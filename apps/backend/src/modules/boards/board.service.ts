import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../utils/errors.js';

export async function requireOwnedBoard(boardId: string, userId: string) {
  const board = await prisma.board.findFirst({
    where: { id: boardId, ownerId: userId },
  });
  if (!board) throw new AppError(404, 'Board not found');
  return board;
}

export async function createBoard(userId: string, input: { title: string; description?: string | null }) {
  return prisma.board.create({
    data: { ownerId: userId, title: input.title, description: input.description ?? null },
  });
}

export async function getBoards(userId: string) {
  return prisma.board.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getBoard(boardId: string, userId: string) {
  await requireOwnedBoard(boardId, userId);
  return prisma.board.findUnique({
    where: { id: boardId },
    include: {
      lists: {
        orderBy: { position: 'asc' },
        include: { cards: { orderBy: { position: 'asc' } } },
      },
    },
  });
}

export async function updateBoard(boardId: string, userId: string, input: { title?: string; description?: string | null }) {
  await requireOwnedBoard(boardId, userId);
  return prisma.board.update({ where: { id: boardId }, data: input });
}

export async function deleteBoard(boardId: string, userId: string) {
  await requireOwnedBoard(boardId, userId);
  await prisma.board.delete({ where: { id: boardId } });
}

export interface CardReorderItem {
  cardId: string;
  listId: string;
  position: number;
}

export async function reorderCards(boardId: string, userId: string, items: CardReorderItem[]) {
  await requireOwnedBoard(boardId, userId);

  if (items.length === 0) return { updatedCards: 0 };

  const listIds = [...new Set(items.map((item) => item.listId))];
  const cardIds = [...new Set(items.map((item) => item.cardId))];

  const [lists, cards] = await Promise.all([
    prisma.list.findMany({ where: { id: { in: listIds }, boardId }, select: { id: true } }),
    prisma.card.findMany({
      where: { id: { in: cardIds }, list: { boardId } },
      select: { id: true, listId: true },
    }),
  ]);

  if (lists.length !== listIds.length) throw new AppError(404, 'List not found');
  if (cards.length !== cardIds.length) throw new AppError(404, 'Card not found');

  const affectedListIds = [...new Set([...cards.map((card) => card.listId), ...listIds])];

  // Fetch current cards across affected lists once, outside any interactive transaction
  const currentCards = await prisma.card.findMany({
    where: { listId: { in: affectedListIds } },
    orderBy: [{ listId: 'asc' }, { position: 'asc' }],
    select: { id: true, listId: true },
  });

  const itemByCardId = new Map<string, CardReorderItem>();
  for (const item of items) {
    itemByCardId.set(item.cardId, item);
  }

  // Group cards by target listId and normalize positions 0..n-1
  const cardsByList = new Map<string, string[]>();
  for (const listId of affectedListIds) cardsByList.set(listId, []);

  const orderedItems = [...items].sort((a, b) => a.position - b.position);
  const placedCardIds = new Set<string>();

  for (const item of orderedItems) {
    const bucket = cardsByList.get(item.listId) ?? [];
    bucket.push(item.cardId);
    cardsByList.set(item.listId, bucket);
    placedCardIds.add(item.cardId);
  }

  for (const card of currentCards) {
    if (placedCardIds.has(card.id)) continue;
    const bucket = cardsByList.get(card.listId) ?? [];
    bucket.push(card.id);
    cardsByList.set(card.listId, bucket);
  }

  const finalUpdates: Array<{ cardId: string; listId: string; position: number }> = [];
  for (const [listId, bucket] of cardsByList.entries()) {
    bucket.forEach((cardId, position) => {
      finalUpdates.push({ cardId, listId, position });
    });
  }

  // Phase 1: move positions to negative offsets to avoid (listId, position) unique conflicts
  const tempOps = finalUpdates.map((entry, index) =>
    prisma.card.update({
      where: { id: entry.cardId },
      data: { position: -(index + 1) },
    }),
  );

  // Phase 2: apply final listId + position
  const applyOps = finalUpdates.map((entry) =>
    prisma.card.update({
      where: { id: entry.cardId },
      data: { listId: entry.listId, position: entry.position },
    }),
  );

  await prisma.$transaction([...tempOps, ...applyOps]);

  return { updatedCards: itemByCardId.size };
}

export interface ListReorderItem {
  listId: string;
  position: number;
}

export async function reorderLists(boardId: string, userId: string, items: ListReorderItem[]) {
  await requireOwnedBoard(boardId, userId);

  if (items.length === 0) return { updatedLists: 0 };

  const lists = await prisma.list.findMany({
    where: { id: { in: items.map((item) => item.listId) }, boardId },
    select: { id: true },
  });
  if (lists.length !== items.length) throw new AppError(404, 'List not found');

  const tempOps = items.map((item, index) =>
    prisma.list.update({
      where: { id: item.listId },
      data: { position: -(index + 1) },
    }),
  );

  const applyOps = items.map((item) =>
    prisma.list.update({
      where: { id: item.listId },
      data: { position: item.position },
    }),
  );

  await prisma.$transaction([...tempOps, ...applyOps]);

  return { updatedLists: items.length };
}
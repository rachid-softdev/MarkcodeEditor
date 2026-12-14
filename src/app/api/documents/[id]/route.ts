import { apiError } from '@/lib/api-error';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    const document = await prisma.document.findUnique({
      where: { id },
      include: {
        collaborators: {
          include: { user: { select: { id: true, email: true, name: true } } },
        },
      },
    });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    const isOwner = session?.user?.id === document.userId;
    const isCollaborator = document.collaborators.some(
      (c) => c.userId === session?.user?.id
    );

    if (!document.isPublic && !isOwner && !isCollaborator) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json({ document });
  } catch (error) { return apiError(error); }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const document = await prisma.document.findUnique({ where: { id } });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    if (document.userId !== session.user.id) {
      const collaborator = await prisma.collaborator.findFirst({
        where: { documentId: id, userId: session.user.id, role: { in: ['EDITOR', 'OWNER'] } },
      });

      if (!collaborator) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
    }

    const body = await request.json();
    const { title, content, isPublic } = body;

    const updatedDocument = await prisma.document.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(content !== undefined && { content }),
        ...(isPublic !== undefined && { isPublic }),
      },
    });

    if (content !== undefined) {
      await prisma.documentVersion.create({
        data: {
          documentId: id,
          content,
          userId: session.user.id,
        },
      });
    }

    return NextResponse.json({ document: updatedDocument });
  } catch (error) { return apiError(error); }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const document = await prisma.document.findUnique({ where: { id } });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    if (document.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await prisma.document.delete({ where: { id } });

    return NextResponse.json({ message: 'Document deleted' });
  } catch (error) { return apiError(error); }
}
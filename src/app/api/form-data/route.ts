import { NextResponse } from 'next/server';
import { saveFormData, getFormData, deleteFormData } from '@/lib/redis';

export async function GET(request: Request) {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    try {
        const formData = await getFormData(sessionId);
        return NextResponse.json({ formData });
    } catch (error) {
        console.error('Error retrieving form data:', error);
        return NextResponse.json({ error: 'Failed to retrieve form data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const { sessionId, formData } = await request.json();

    if (!sessionId || !formData) {
        return NextResponse.json({ error: 'Session ID and form data are required' }, { status: 400 });
    }

    try {
        await saveFormData(sessionId, formData);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error saving form data:', error);
        return NextResponse.json({ error: 'Failed to save form data' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    try {
        await deleteFormData(sessionId);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting form data:', error);
        return NextResponse.json({ error: 'Failed to delete form data' }, { status: 500 });
    }
}
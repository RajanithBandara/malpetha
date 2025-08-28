import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
    throw new Error('MONGODB_URI environment variable is not defined');
}

const client = new MongoClient(uri);

export async function GET() {
    try {
        await client.connect();
        const db = client.db(process.env.MONGODB_DB || 'school_registration');
        const collection = db.collection('registrations');

        const allRegistrations = await collection.find({}).sort({ submittedAt: -1 }).toArray();

        const totalRegistrations = allRegistrations.length;
        const approvedCount = allRegistrations.filter(reg => reg.status === 'approved').length;
        const rejectedCount = allRegistrations.filter(reg => reg.status === 'rejected').length;
        const pendingCount = allRegistrations.filter(reg => !reg.status || reg.status === 'pending').length;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const todayRegistrations = allRegistrations.filter(reg => {
            const regDate = new Date(reg.submittedAt || reg.createdAt);
            return regDate >= today && regDate < tomorrow;
        }).length;

        // Last week's registrations for growth calculation
        const lastWeek = new Date(today);
        lastWeek.setDate(today.getDate() - 7);
        const lastWeekRegistrations = allRegistrations.filter(reg => {
            const regDate = new Date(reg.submittedAt || reg.createdAt);
            return regDate >= lastWeek && regDate < today;
        }).length;

        // Calculate weekly growth
        const weeklyGrowth = lastWeekRegistrations > 0
            ? Math.round(((todayRegistrations - lastWeekRegistrations) / lastWeekRegistrations) * 100)
            : 0;

        // Recent registrations (last 10)
        const recentRegistrations = allRegistrations.slice(0, 10).map(reg => ({
            _id: reg._id,
            name: reg.name || reg.studentName || 'N/A',
            email: reg.email || reg.studentEmail || 'N/A',
            school: reg.school || reg.schoolName || 'N/A',
            submittedAt: reg.submittedAt || reg.createdAt || new Date().toISOString(),
            status: reg.status || 'pending'
        }));

        const last6Months = [];

        for (let i = 5; i >= 0; i--) {
            const monthStart = new Date();
            monthStart.setMonth(monthStart.getMonth() - i, 1);
            monthStart.setHours(0, 0, 0, 0);

            const monthEnd = new Date(monthStart);
            monthEnd.setMonth(monthEnd.getMonth() + 1);

            const monthName = monthStart.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

            const monthRegistrations = allRegistrations.filter(reg => {
                const regDate = new Date(reg.submittedAt || reg.createdAt);
                return regDate >= monthStart && regDate < monthEnd;
            }).length;

            last6Months.push({
                month: monthName,
                registrations: monthRegistrations
            });
        }

        const dashboardData = {
            totalRegistrations,
            approvedCount,
            rejectedCount,
            pendingCount,
            todayRegistrations,
            weeklyGrowth,
            recentRegistrations,
            monthlyStats: last6Months,
            lastUpdated: new Date().toISOString()
        };

        return NextResponse.json({
            success: true,
            data: dashboardData
        });

    } catch (error) {
        console.error('Dashboard stats error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch dashboard statistics' },
            { status: 500 }
        );
    } finally {
        await client.close();
    }
}
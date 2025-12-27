import React, { useEffect, useMemo } from 'react';
import AdminSidebar from '../components/layout/AdminSidebar';
import { useRoomStore } from '../store/roomStore';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend,
} from 'recharts';
import { Card } from '@/components/ui/card';
import {
    Users,
    Home,
    Eye,
    TrendingUp,
    PieChart as PieChartIcon,
    BarChart3,
    MapPin,
    Building2,
} from 'lucide-react';

const COLORS = ['#7172f9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const AdminReportsPage: React.FC = () => {
    const { adminReports, fetchAdminReports, isLoading } = useRoomStore();

    useEffect(() => {
        fetchAdminReports();
    }, [fetchAdminReports]);

    const growthData = useMemo(() => {
        if (!adminReports?.growth) return [];

        // Combine user and room growth by month
        const months: Record<string, any> = {};

        adminReports.growth.users.forEach((item: any) => {
            const key = `${item._id.year}-${item._id.month}`;
            months[key] = {
                name: new Date(item._id.year, item._id.month - 1).toLocaleString('default', { month: 'short' }),
                users: item.count,
                rooms: 0
            };
        });

        adminReports.growth.rooms.forEach((item: any) => {
            const key = `${item._id.year}-${item._id.month}`;
            if (months[key]) {
                months[key].rooms = item.count;
            } else {
                months[key] = {
                    name: new Date(item._id.year, item._id.month - 1).toLocaleString('default', { month: 'short' }),
                    users: 0,
                    rooms: item.count
                };
            }
        });

        return Object.values(months);
    }, [adminReports]);

    const roomStatusData = useMemo(() => {
        if (!adminReports?.rooms?.byStatus) return [];
        return adminReports.rooms.byStatus.map((item: any) => ({
            name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
            value: item.count
        }));
    }, [adminReports]);

    const roomTypeData = useMemo(() => {
        if (!adminReports?.rooms?.byType) return [];
        return adminReports.rooms.byType.map((item: any) => ({
            name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
            count: item.count
        }));
    }, [adminReports]);

    if (isLoading && !adminReports) {
        return (
            <div className="flex">
                <AdminSidebar />
                <div className="flex-1 ml-64 flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-[#7172f9] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600 font-semibold">Generating reports...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <AdminSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Platform Reports</h1>
                    <p className="text-gray-600">Comprehensive analytics and platform performance metrics</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100 rounded-xl">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Total Users</p>
                                <p className="text-2xl font-black text-gray-900">{adminReports?.users?.total || 0}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-100 rounded-xl">
                                <Home className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Total Properties</p>
                                <p className="text-2xl font-black text-gray-900">{adminReports?.rooms?.total || 0}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple-100 rounded-xl">
                                <Eye className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Total Views</p>
                                <p className="text-2xl font-black text-gray-900">{adminReports?.popularity?.totalViews || 0}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-orange-100 rounded-xl">
                                <TrendingUp className="w-6 h-6 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Avg. Views/Room</p>
                                <p className="text-2xl font-black text-gray-900">
                                    {adminReports?.rooms?.total ? Math.round(adminReports.popularity.totalViews / adminReports.rooms.total) : 0}
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Growth Chart */}
                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-[#7172f9]" />
                                Platform Growth
                            </h3>
                        </div>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={growthData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend />
                                    <Line type="monotone" dataKey="users" stroke="#7172f9" strokeWidth={3} dot={{ r: 4, fill: '#7172f9' }} name="New Users" />
                                    <Line type="monotone" dataKey="rooms" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} name="New Rooms" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Room Status Distribution */}
                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <PieChartIcon className="w-5 h-5 text-[#7172f9]" />
                                Property Status
                            </h3>
                        </div>
                        <div className="h-[300px] flex items-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={roomStatusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {roomStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Room Types */}
                    <Card className="p-6 border-none shadow-sm lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-[#7172f9]" />
                                Property Types
                            </h3>
                        </div>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={roomTypeData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                                    <Tooltip
                                        cursor={{ fill: '#f9fafb' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="count" fill="#7172f9" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Popular Cities */}
                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-[#7172f9]" />
                                Top Cities
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {adminReports?.rooms?.byCity?.sort((a: any, b: any) => b.count - a.count).slice(0, 5).map((city: any, idx: number) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-sm font-bold text-gray-900 shadow-sm">
                                            {idx + 1}
                                        </div>
                                        <span className="font-semibold text-gray-700">{city._id}</span>
                                    </div>
                                    <span className="text-sm font-bold text-[#7172f9]">{city.count} rooms</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Top Viewed Rooms */}
                <Card className="p-6 border-none shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-[#7172f9]" />
                            Most Viewed Properties
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                                    <th className="pb-4">Property</th>
                                    <th className="pb-4">Location</th>
                                    <th className="pb-4">Price</th>
                                    <th className="pb-4">Views</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {adminReports?.popularity?.topRooms?.map((room: any, idx: number) => (
                                    <tr key={idx} className="group">
                                        <td className="py-4">
                                            <p className="font-bold text-gray-900 group-hover:text-[#7172f9] transition-colors">{room.title}</p>
                                        </td>
                                        <td className="py-4 text-sm text-gray-500">{room.location.city}</td>
                                        <td className="py-4 font-bold text-gray-900">₹{room.price.toLocaleString()}</td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden max-w-[100px]">
                                                    <div
                                                        className="h-full bg-[#7172f9]"
                                                        style={{ width: `${(room.views / adminReports.popularity.topRooms[0].views) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-sm font-bold text-gray-700">{room.views}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </main>
        </div>
    );
};

export default AdminReportsPage;

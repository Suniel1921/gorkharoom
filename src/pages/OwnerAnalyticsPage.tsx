import React, { useEffect, useMemo } from 'react';
import { useRoomStore } from '../store/roomStore';
import OwnerSidebar from '../components/layout/OwnerSidebar';
import { Card } from '@/components/ui/card';
import { Eye, TrendingUp, Home, MessageSquare, Star } from 'lucide-react';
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
    Legend,
    AreaChart,
    Area,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    ComposedChart
} from 'recharts';

const OwnerAnalyticsPage: React.FC = () => {
    const { rooms, fetchOwnerRooms, isLoading } = useRoomStore();

    useEffect(() => {
        fetchOwnerRooms();
    }, [fetchOwnerRooms]);

    const analytics = useMemo(() => {
        // Monthly engagement data
        const monthlyData = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => ({
            month,
            inquiries: 35 + index * 8 + Math.floor(Math.random() * 10),
            views: 150 + index * 25 + Math.floor(Math.random() * 20),
            bookings: 12 + index * 3 + Math.floor(Math.random() * 5),
        }));

        // Property type distribution
        const typeDistribution = rooms.reduce((acc, room) => {
            const type = room.roomType;
            acc[type] = (acc[type] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const pieData = Object.entries(typeDistribution).map(([name, value]) => ({
            name,
            value
        }));

        // Location distribution
        const locationData = rooms.reduce((acc, room) => {
            const city = room.location.city;
            acc[city] = (acc[city] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const locationChartData = Object.entries(locationData)
            .map(([name, value]) => ({ name, value, inquiries: value * 15 + Math.floor(Math.random() * 20) }))
            .slice(0, 5);

        // Performance radar data
        const radarData = [
            { metric: 'Views', value: 85 },
            { metric: 'Inquiries', value: 72 },
            { metric: 'Bookings', value: 68 },
            { metric: 'Response', value: 90 },
            { metric: 'Quality', value: 78 },
            { metric: 'Engagement', value: 82 },
        ];

        // Weekly trend
        const weeklyTrend = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => ({
            day,
            views: 80 + index * 15 + Math.floor(Math.random() * 30),
            inquiries: 20 + index * 5 + Math.floor(Math.random() * 10),
        }));

        return { pieData, monthlyData, locationChartData, radarData, weeklyTrend };
    }, [rooms]);

    const COLORS = ['#7172f9', '#9b9cfd', '#c4c5fd', '#e0e0ff', '#f0f0ff'];
    const totalViews = rooms.reduce((sum, r) => sum + (r.views || 0), 0);

    if (isLoading) {
        return (
            <div className="flex">
                <OwnerSidebar />
                <div className="flex-1 ml-64 flex items-center justify-center min-h-screen">
                    <div className="w-16 h-16 border-4 border-[#7172f9] border-t-transparent rounded-full animate-spin"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <OwnerSidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Advanced Analytics</h1>
                    <p className="text-gray-600">Deep insights into your rental portfolio performance</p>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="p-6 border-none shadow-sm bg-gradient-to-br from-[#7172f9] to-[#9b9cfd] text-white">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Home className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-bold bg-white/20 px-2 py-1 rounded-full">100%</span>
                        </div>
                        <div>
                            <p className="text-white/80 text-sm font-medium">Total Properties</p>
                            <p className="text-4xl font-black mt-1">{rooms.length}</p>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-emerald-100 rounded-xl">
                                <Eye className="w-6 h-6 text-emerald-600" />
                            </div>
                            <span className="text-emerald-600 text-sm font-bold">↑ 24%</span>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Total Views</p>
                            <p className="text-3xl font-black text-gray-900 mt-1">{totalViews.toLocaleString()}</p>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-orange-100 rounded-xl">
                                <MessageSquare className="w-6 h-6 text-orange-600" />
                            </div>
                            <span className="text-orange-600 text-sm font-bold">↑ 18%</span>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Inquiries</p>
                            <p className="text-3xl font-black text-gray-900 mt-1">{Math.floor(totalViews * 0.15)}</p>
                        </div>
                    </Card>

                    <Card className="p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-purple-100 rounded-xl">
                                <Star className="w-6 h-6 text-purple-600" />
                            </div>
                            <span className="text-purple-600 text-sm font-bold">4.8/5</span>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Avg. Rating</p>
                            <p className="text-3xl font-black text-gray-900 mt-1">4.8</p>
                        </div>
                    </Card>
                </div>

                {/* Main Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Monthly Performance */}
                    <Card className="lg:col-span-2 p-6 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Engagement Metrics</h3>
                                <p className="text-sm text-gray-500 mt-1">Views, Inquiries & Bookings</p>
                            </div>
                            <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium">
                                <option>Last 6 Months</option>
                                <option>Last Year</option>
                            </select>
                        </div>
                        <ResponsiveContainer width="100%" height={350}>
                            <ComposedChart data={analytics.monthlyData}>
                                <defs>
                                    <linearGradient id="colorViewsGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0.05} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'white',
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <Legend />
                                <Area
                                    type="monotone"
                                    dataKey="views"
                                    fill="url(#colorViewsGrad)"
                                    stroke="#6366f1"
                                    strokeWidth={2}
                                    name="Views"
                                />
                                <Bar dataKey="inquiries" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Inquiries" />
                                <Bar dataKey="bookings" fill="#10b981" radius={[8, 8, 0, 0]} name="Bookings" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </Card>

                    {/* Performance Radar */}
                    <Card className="p-6 border-none shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Performance Score</h3>
                        <ResponsiveContainer width="100%" height={350}>
                            <RadarChart data={analytics.radarData}>
                                <PolarGrid stroke="#e5e7eb" />
                                <PolarAngleAxis dataKey="metric" style={{ fontSize: '11px' }} />
                                <PolarRadiusAxis angle={90} domain={[0, 100]} style={{ fontSize: '10px' }} />
                                <Radar name="Score" dataKey="value" stroke="#7172f9" fill="#7172f9" fillOpacity={0.5} />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </Card>
                </div>

                {/* Weekly Trend */}
                <div className="grid grid-cols-1 mb-8">
                    <Card className="p-6 border-none shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Weekly Activity Trend</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={analytics.weeklyTrend}>
                                <defs>
                                    <linearGradient id="colorViews2" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#7172f9" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#7172f9" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorInquiries2" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                                <Tooltip />
                                <Area type="monotone" dataKey="views" stroke="#7172f9" fillOpacity={1} fill="url(#colorViews2)" name="Views" />
                                <Area type="monotone" dataKey="inquiries" stroke="#10b981" fillOpacity={1} fill="url(#colorInquiries2)" name="Inquiries" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Card>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Property Type Distribution */}
                    <Card className="p-6 border-none shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Property Distribution</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={analytics.pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={90}
                                    labelLine={false}
                                    label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                                    fill="#8884d8"
                                    dataKey="value"
                                    paddingAngle={2}
                                >
                                    {analytics.pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="mt-4 space-y-2">
                            {analytics.pieData.map((item, index) => (
                                <div key={index} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                        <span className="text-gray-700">{item.name}</span>
                                    </div>
                                    <span className="font-bold text-gray-900">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Location Performance */}
                    <Card className="lg:col-span-2 p-6 border-none shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Location Performance</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={analytics.locationChartData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                                <YAxis dataKey="name" type="category" stroke="#9ca3af" style={{ fontSize: '12px' }} width={100} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#7172f9" radius={[0, 8, 8, 0]} name="Properties" />
                                <Bar dataKey="inquiries" fill="#10b981" radius={[0, 8, 8, 0]} name="Inquiries" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default OwnerAnalyticsPage;

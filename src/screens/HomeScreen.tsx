import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { useAuthStore } from '../store/authStore';
import { CondominiumService } from '../services/condominium';
import { ResidentService } from '../services/resident';
import { UnitService } from '../services/unit';
import { IncidentService } from '../services/incident';

const StatCard = ({ title, count, color, emoji }: { title: string, count: number, color: string, emoji: string }) => (
    <View className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 w-[48%] mb-4">
        <View className={`w-10 h-10 rounded-full items-center justify-center mb-4 ${color} bg-opacity-20`}>
            <Text className="text-xl">{emoji}</Text>
        </View>
        <Text className="text-3xl font-bold text-gray-800 mb-1">{count}</Text>
        <Text className="text-gray-500 text-sm">{title}</Text>
    </View>
);

const MenuButton = ({ title, emoji, onPress }: { title: string, emoji: string, onPress: () => void }) => (
    <TouchableOpacity
        onPress={onPress}
        className="flex-row items-center bg-white p-4 rounded-xl border border-gray-100 mb-3 shadow-sm"
    >
        <View className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center mr-4">
            <Text className="text-lg">{emoji}</Text>
        </View>
        <Text className="text-gray-700 font-semibold text-lg flex-1">{title}</Text>
        <Text className="text-gray-400">&gt;</Text>
    </TouchableOpacity>
);

export const HomeScreen = () => {
    const navigation = useNavigation<any>();
    const { user, logout } = useAuthStore();
    const [stats, setStats] = useState({ condos: 0, residents: 0, units: 0, incidents: 0 });
    const [loading, setLoading] = useState(true);

    const isAdmin = user?.role === 'ROLE_ADMIN' || user?.role === 'ROLE_ADMINISTRATOR';

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        setLoading(true);
        try {
            // Run in parallel
            const [condos, residents, units, incidents] = await Promise.all([
                CondominiumService.getAll().catch(() => []),
                ResidentService.getAll().catch(() => []),
                UnitService.getAll().catch(() => []),
                IncidentService.getAll().catch(() => [])
            ]);

            setStats({
                condos: condos.length,
                residents: residents.length,
                units: units.length,
                incidents: incidents.length
            });
        } catch (e) {
            console.error('Error loading stats', e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <View className="flex-row justify-between items-center mb-8">
                    <View>
                        <Text className="text-2xl font-bold text-gray-900">Welcome,</Text>
                        <Text className="text-xl text-gray-600">{user?.firstname}!</Text>
                    </View>
                    <TouchableOpacity onPress={logout} className="bg-red-50 px-4 py-2 rounded-lg">
                        <Text className="text-red-500 font-bold">Logout</Text>
                    </TouchableOpacity>
                </View>

                <Text className="text-gray-500 mb-6">
                    {isAdmin ? 'System Overview' : 'Resident Dashboard'}
                </Text>

                {/* Stats Grid */}
                <View className="flex-row flex-wrap justify-between mb-8">
                    <StatCard title="Condominios" count={stats.condos} emoji="🏢" color="bg-indigo-100" />
                    <StatCard title="Residentes" count={stats.residents} emoji="👥" color="bg-green-100" />
                    <StatCard title="Unidades" count={stats.units} emoji="🏠" color="bg-blue-100" />
                    <StatCard title="Incidencias" count={stats.incidents} emoji="⚠️" color="bg-orange-100" />
                </View>

                <Text className="text-xl font-bold text-gray-800 mb-4">Menu</Text>

                {isAdmin && (
                    <>
                        <MenuButton title="Condominios" emoji="🏢" onPress={() => navigation.navigate('CondominiumList')} />
                        <MenuButton title="Unidades" emoji="🏠" onPress={() => navigation.navigate('UnitList')} />
                        <MenuButton title="Administradores" emoji="👔" onPress={() => navigation.navigate('AdminList')} />
                    </>
                )}

                <MenuButton
                    title="Incidencias"
                    emoji="⚠️"
                    onPress={() => navigation.navigate('IncidentList')}
                />

                <MenuButton
                    title={isAdmin ? "Residentes" : "Mi Perfil"}
                    emoji="👥"
                    onPress={() => isAdmin ? navigation.navigate('ResidentList') : navigation.navigate('Profile')}
                />

            </ScrollView>
        </SafeAreaView >
    );
};

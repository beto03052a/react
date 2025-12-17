import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IncidentService } from '../../services/incident';
import { Incident } from '../../types/models';

export const IncidentListScreen = () => {
    const [incidents, setIncidents] = useState<Incident[]>([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await IncidentService.getAll();
            setIncidents(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const StatusBadge = ({ status }: { status: string }) => {
        let colorClass = "bg-gray-100 text-gray-800";
        if (status === 'PENDING') colorClass = "bg-yellow-100 text-yellow-800";
        if (status === 'IN_PROGRESS') colorClass = "bg-blue-100 text-blue-800";
        if (status === 'RESOLVED') colorClass = "bg-green-100 text-green-800";
        if (status === 'CLOSED') colorClass = "bg-gray-200 text-gray-600";

        return (
            <View className={`px-2 py-1 rounded-full self-start ${colorClass.split(' ')[0]}`}>
                <Text className={`text-xs font-bold ${colorClass.split(' ')[1]}`}>{status}</Text>
            </View>
        );
    };

    const renderItem = ({ item }: { item: Incident }) => (
        <TouchableOpacity className="bg-white p-4 rounded-xl mb-3 border border-gray-100 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
                <View className="flex-1">
                    <Text className="font-bold text-lg text-gray-800 mb-1">{item.title}</Text>
                    <Text className="text-gray-500 text-sm mb-2">{new Date(item.reportedDate || '').toLocaleDateString()}</Text>
                </View>
                <StatusBadge status={item.status} />
            </View>
            <Text className="text-gray-600 mb-2" numberOfLines={2}>{item.description}</Text>
            <View className="flex-row items-center justify-between mt-2 pt-2 border-t border-gray-50">
                <Text className="text-xs text-gray-400">Unit: {item.unitNumber || item.unitId}</Text>
                <Text className="text-xs text-gray-400">Type: {item.type}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white shadow-sm mb-2 flex-row justify-between items-center">
                <Text className="text-xl font-bold text-gray-800">Incidencias</Text>
                <TouchableOpacity onPress={loadData}>
                    <Text className="text-blue-500">Refresh</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" color="#4F46E5" />
                </View>
            ) : (
                <FlatList
                    data={incidents}
                    keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                    renderItem={renderItem}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">No incidents found</Text>}
                />
            )}
        </SafeAreaView>
    );
};

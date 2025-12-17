import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { UnitService } from '../../services/unit';
import { Unit } from '../../types/models';

export const UnitListScreen = () => {
    const navigation = useNavigation<any>();
    const isFocused = useIsFocused();
    const [units, setUnits] = useState<Unit[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isFocused) {
            loadUnits();
        }
    }, [isFocused]);

    const loadUnits = async () => {
        setLoading(true);
        try {
            const data = await UnitService.getAll();
            setUnits(data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load units');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: number) => {
        Alert.alert(
            'Delete Unit',
            'Are you sure you want to delete this unit?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await UnitService.delete(id);
                            loadUnits();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete unit');
                        }
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Unit }) => (
        <View className="bg-white p-4 mb-3 rounded-xl border border-gray-100 shadow-sm flex-row justify-between items-center">
            <View className="flex-1">
                <Text className="text-lg font-bold text-gray-800">Unit {item.unitNumber}</Text>
                <Text className="text-gray-500">Type: {item.type}</Text>
                <View className={`mt-1 self-start px-2 py-1 rounded-full ${item.status === 'OCCUPIED' ? 'bg-green-100' : 'bg-gray-100'
                    }`}>
                    <Text className={`text-xs font-bold ${item.status === 'OCCUPIED' ? 'text-green-700' : 'text-gray-600'
                        }`}>
                        {item.status}
                    </Text>
                </View>
            </View>
            <View className="flex-row gap-2">
                <TouchableOpacity
                    onPress={() => navigation.navigate('UnitForm', { id: item.id })}
                    className="bg-blue-50 p-2 rounded-lg"
                >
                    <Text className="text-blue-500 font-bold">Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => item.id && handleDelete(item.id)}
                    className="bg-red-50 p-2 rounded-lg"
                >
                    <Text className="text-red-500 font-bold">Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 flex-row justify-between items-center">
                <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
                    <Text className="text-lg text-gray-600">Back</Text>
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-900">Units</Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('UnitForm')}
                    className="bg-indigo-600 px-4 py-2 rounded-lg"
                >
                    <Text className="text-white font-bold">+ New</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#4F46E5" />
                </View>
            ) : (
                <FlatList
                    data={units}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="items-center mt-10">
                            <Text className="text-gray-500">No units found.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

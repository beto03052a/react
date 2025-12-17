import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { CondominiumService } from '../../services/condominium';
import { Condominium } from '../../types/models';

export const CondominiumListScreen = () => {
    const navigation = useNavigation<any>();
    const isFocused = useIsFocused();
    const [condos, setCondos] = useState<Condominium[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isFocused) {
            loadCondos();
        }
    }, [isFocused]);

    const loadCondos = async () => {
        setLoading(true);
        try {
            const data = await CondominiumService.getAll();
            setCondos(data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load condominiums');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: number) => {
        Alert.alert(
            'Delete Condominium',
            'Are you sure you want to delete this condominium?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await CondominiumService.delete(id);
                            loadCondos();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete condominium');
                        }
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Condominium }) => (
        <View className="bg-white p-4 mb-3 rounded-xl border border-gray-100 shadow-sm flex-row justify-between items-center">
            <View className="flex-1">
                <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
                <Text className="text-gray-500">{item.address}</Text>
                {item.contactPhone && <Text className="text-gray-400 text-sm">{item.contactPhone}</Text>}
            </View>
            <View className="flex-row gap-2">
                <TouchableOpacity
                    onPress={() => navigation.navigate('CondominiumForm', { id: item.id })}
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
                <Text className="text-xl font-bold text-gray-900">Condominiums</Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('CondominiumForm')}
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
                    data={condos}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="items-center mt-10">
                            <Text className="text-gray-500">No condominiums found.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

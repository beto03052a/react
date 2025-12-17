import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { AdminService } from '../../services/admin';
import { Admin } from '../../types/models';

export const AdminListScreen = () => {
    const navigation = useNavigation<any>();
    const isFocused = useIsFocused();
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isFocused) {
            loadAdmins();
        }
    }, [isFocused]);

    const loadAdmins = async () => {
        setLoading(true);
        try {
            const data = await AdminService.getAll();
            setAdmins(data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load admins');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: number) => {
        Alert.alert(
            'Delete Admin',
            'Are you sure you want to delete this admin?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await AdminService.delete(id);
                            loadAdmins();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete admin');
                        }
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Admin }) => (
        <View className="bg-white p-4 mb-3 rounded-xl border border-gray-100 shadow-sm flex-row justify-between items-center">
            <View className="flex-1">
                <Text className="text-lg font-bold text-gray-800">{item.firstname} {item.lastname}</Text>
                <Text className="text-gray-500">{item.email}</Text>
                {item.phone && <Text className="text-gray-400 text-sm">{item.phone}</Text>}
            </View>
            <View className="flex-row gap-2">
                <TouchableOpacity
                    onPress={() => navigation.navigate('AdminForm', { id: item.id })}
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
                <Text className="text-xl font-bold text-gray-900">Administrators</Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('AdminForm')}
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
                    data={admins}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="items-center mt-10">
                            <Text className="text-gray-500">No administrators found.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

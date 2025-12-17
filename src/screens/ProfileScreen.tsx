import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/Button';

export const ProfileScreen = () => {
    const { user, logout } = useAuthStore();

    return (
        <SafeAreaView className="flex-1 bg-white p-6">
            <View className="items-center mb-8 mt-4">
                <View className="w-24 h-24 bg-indigo-100 rounded-full items-center justify-center mb-4">
                    <Text className="text-4xl text-indigo-600 font-bold">
                        {user?.firstname?.[0]?.toUpperCase()}
                    </Text>
                </View>
                <Text className="text-2xl font-bold text-gray-900">{user?.firstname} {user?.lastname}</Text>
                <Text className="text-gray-500">{user?.email}</Text>
                <View className="bg-indigo-50 px-3 py-1 rounded-full mt-2">
                    <Text className="text-indigo-600 text-sm font-medium">{user?.role}</Text>
                </View>
            </View>

            <View className="border-t border-gray-100 pt-6">
                <Text className="text-lg font-bold mb-4 text-gray-800">Account Details</Text>

                <View className="mb-4">
                    <Text className="text-gray-500 text-sm">User ID</Text>
                    <Text className="text-gray-800 text-lg">{user?.userId}</Text>
                </View>

                <View className="mb-4">
                    <Text className="text-gray-500 text-sm">Email</Text>
                    <Text className="text-gray-800 text-lg">{user?.email}</Text>
                </View>
            </View>

            <View className="mt-auto">
                <Button title="Logout" onPress={logout} variant="secondary" />
            </View>
        </SafeAreaView>
    );
};

import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AdminService } from '../../services/admin';
import { Admin } from '../../types/models';

export const AdminFormScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { id } = route.params || {};

    const [formData, setFormData] = useState<Admin>({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
    });
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(!!id);

    useEffect(() => {
        if (id) {
            loadData();
        }
    }, [id]);

    const loadData = async () => {
        try {
            // Hacking getAll to find, assuming API doesn't have getById or I haven't implemented it in AdminService
            // Actually I haven't implemented getById in AdminService.
            const all = await AdminService.getAll();
            const found = all.find(a => a.id === id);
            if (found) {
                setFormData(found);
            } else {
                Alert.alert('Error', 'Admin not found');
                navigation.goBack();
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load admin');
        } finally {
            setInitialLoading(false);
        }
    };

    const handleSave = async () => {
        if (!formData.firstname || !formData.lastname || !formData.email) {
            Alert.alert('Error', 'First Name, Last Name and Email are required');
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await AdminService.update(id, formData);
                Alert.alert('Success', 'Admin updated successfully');
            } else {
                await AdminService.create(formData);
                Alert.alert('Success', 'Admin created successfully');
            }
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to save admin');
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return (
            <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
                <ActivityIndicator size="large" color="#4F46E5" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 flex-row items-center border-b border-gray-200 bg-white">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Text className="text-gray-600 text-lg">Cancel</Text>
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-900 flex-1 text-center">
                    {id ? 'Edit Admin' : 'New Admin'}
                </Text>
                <TouchableOpacity onPress={handleSave} disabled={loading}>
                    <Text className={`text-lg font-bold ${loading ? 'text-gray-400' : 'text-indigo-600'}`}>
                        Save
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">First Name</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="First Name"
                        value={formData.firstname}
                        onChangeText={(text) => setFormData({ ...formData, firstname: text })}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Last Name</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="Last Name"
                        value={formData.lastname}
                        onChangeText={(text) => setFormData({ ...formData, lastname: text })}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Email</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="Email"
                        value={formData.email}
                        onChangeText={(text) => setFormData({ ...formData, email: text })}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Phone</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="Phone"
                        value={formData.phone}
                        onChangeText={(text) => setFormData({ ...formData, phone: text })}
                        keyboardType="phone-pad"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

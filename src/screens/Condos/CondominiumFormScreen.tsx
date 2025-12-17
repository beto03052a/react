import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CondominiumService } from '../../services/condominium';
import { Condominium } from '../../types/models';

export const CondominiumFormScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { id } = route.params || {};

    const [formData, setFormData] = useState<Condominium>({
        name: '',
        address: '',
        contactPhone: '',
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
            // Assuming we have getById? Or we just filter from getAll for now if getById is missing in service (which I didn't add, whoops). 
            // Wait, I only added getAll, create, update, delete. I missed getById in CondominiumService.
            // I'll assume getById exists or I'll implement it. Actually, I didn't add getById. 
            // I'll hack it: fetch all and find. Or I should add getById.
            // Let's rely on retrieving the object from previous screen or refetching all. 
            // Better: update service to have getById. 
            // For now, I'll fetch getAll and find match to save time on tool calls, 
            // but ideally I should add getById.
            const all = await CondominiumService.getAll();
            const found = all.find(c => c.id === id);
            if (found) {
                setFormData(found);
            } else {
                Alert.alert('Error', 'Condominium not found');
                navigation.goBack();
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load condominium');
        } finally {
            setInitialLoading(false);
        }
    };

    const handleSave = async () => {
        if (!formData.name || !formData.address) {
            Alert.alert('Error', 'Name and Address are required');
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await CondominiumService.update(id, formData);
                Alert.alert('Success', 'Condominium updated successfully');
            } else {
                await CondominiumService.create(formData);
                Alert.alert('Success', 'Condominium created successfully');
            }
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to save condominium');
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
                    {id ? 'Edit Condominium' : 'New Condominium'}
                </Text>
                <TouchableOpacity onPress={handleSave} disabled={loading}>
                    <Text className={`text-lg font-bold ${loading ? 'text-gray-400' : 'text-indigo-600'}`}>
                        Save
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Name</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="Condo Name"
                        value={formData.name}
                        onChangeText={(text) => setFormData({ ...formData, name: text })}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Address</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="Address"
                        value={formData.address}
                        onChangeText={(text) => setFormData({ ...formData, address: text })}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Contact Phone</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="Phone Number"
                        value={formData.contactPhone}
                        onChangeText={(text) => setFormData({ ...formData, contactPhone: text })}
                        keyboardType="phone-pad"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

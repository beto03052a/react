import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator, Modal } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { UnitService } from '../../services/unit';
import { CondominiumService } from '../../services/condominium';
import { Unit, Condominium } from '../../types/models';

export const UnitFormScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { id } = route.params || {};

    const [formData, setFormData] = useState<Unit>({
        unitNumber: '',
        type: '',
        status: 'VACANT',
        condominiumId: 0,
    });
    const [condos, setCondos] = useState<Condominium[]>([]);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [showCondoPicker, setShowCondoPicker] = useState(false);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const condosData = await CondominiumService.getAll();
            setCondos(condosData);

            if (id) {
                // Similarly hacking getAll to find
                const all = await UnitService.getAll();
                const found = all.find(u => u.id === id);
                if (found) {
                    setFormData(found);
                } else {
                    Alert.alert('Error', 'Unit not found');
                    navigation.goBack();
                }
            } else if (condosData.length > 0) {
                setFormData(prev => ({ ...prev, condominiumId: condosData[0].id || 0 }));
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load data');
        } finally {
            setInitialLoading(false);
        }
    };

    const handleSave = async () => {
        if (!formData.unitNumber || !formData.type || !formData.condominiumId) {
            Alert.alert('Error', 'Unit Number, Type and Condominium are required');
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await UnitService.update(id, formData);
                Alert.alert('Success', 'Unit updated successfully');
            } else {
                await UnitService.create(formData);
                Alert.alert('Success', 'Unit created successfully');
            }
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to save unit');
        } finally {
            setLoading(false);
        }
    };

    const getSelectedCondoName = () => {
        const condo = condos.find(c => c.id === formData.condominiumId);
        return condo ? condo.name : 'Select Condominium';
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
                    {id ? 'Edit Unit' : 'New Unit'}
                </Text>
                <TouchableOpacity onPress={handleSave} disabled={loading}>
                    <Text className={`text-lg font-bold ${loading ? 'text-gray-400' : 'text-indigo-600'}`}>
                        Save
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Unit Number</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="e.g. 101"
                        value={formData.unitNumber}
                        onChangeText={(text) => setFormData({ ...formData, unitNumber: text })}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Type</Text>
                    <TextInput
                        className="bg-white border border-gray-300 rounded-lg p-4 text-gray-800"
                        placeholder="e.g. Apartment, House"
                        value={formData.type}
                        onChangeText={(text) => setFormData({ ...formData, type: text })}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Status</Text>
                    <View className="flex-row gap-2">
                        {['VACANT', 'OCCUPIED', 'MAINTENANCE'].map((status) => (
                            <TouchableOpacity
                                key={status}
                                onPress={() => setFormData({ ...formData, status })}
                                className={`px-4 py-2 rounded-full border ${formData.status === status
                                        ? 'bg-indigo-600 border-indigo-600'
                                        : 'bg-white border-gray-300'
                                    }`}
                            >
                                <Text className={formData.status === status ? 'text-white' : 'text-gray-600'}>
                                    {status}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Condominium</Text>
                    <TouchableOpacity
                        onPress={() => setShowCondoPicker(true)}
                        className="bg-white border border-gray-300 rounded-lg p-4"
                    >
                        <Text className="text-gray-800">{getSelectedCondoName()}</Text>
                    </TouchableOpacity>
                </View>

                <Modal
                    visible={showCondoPicker}
                    animationType="slide"
                    transparent={true}
                >
                    <View className="flex-1 justify-end bg-black/50">
                        <View className="bg-white rounded-t-3xl p-6 h-1/2">
                            <View className="flex-row justify-between items-center mb-4">
                                <Text className="text-xl font-bold">Select Condominium</Text>
                                <TouchableOpacity onPress={() => setShowCondoPicker(false)}>
                                    <Text className="text-blue-500">Close</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView>
                                {condos.map(condo => (
                                    <TouchableOpacity
                                        key={condo.id}
                                        onPress={() => {
                                            setFormData({ ...formData, condominiumId: condo.id! });
                                            setShowCondoPicker(false);
                                        }}
                                        className="p-4 border-b border-gray-100"
                                    >
                                        <Text className="text-lg text-gray-800">{condo.name}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </SafeAreaView>
    );
};

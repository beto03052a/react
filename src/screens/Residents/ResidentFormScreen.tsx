import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator, Modal } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ResidentService } from '../../services/resident';
import { UnitService } from '../../services/unit';
import { Resident, Unit } from '../../types/models';

export const ResidentFormScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { id } = route.params || {};

    const [formData, setFormData] = useState<Resident>({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        unitId: undefined,
    });
    const [units, setUnits] = useState<Unit[]>([]);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [showUnitPicker, setShowUnitPicker] = useState(false);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const unitsData = await UnitService.getAll();
            setUnits(unitsData);

            if (id) {
                const resident = await ResidentService.getById(id);
                if (resident) {
                    setFormData(resident);
                } else {
                    Alert.alert('Error', 'Resident not found');
                    navigation.goBack();
                }
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load data');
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
                await ResidentService.update(id, formData);
                Alert.alert('Success', 'Resident updated successfully');
            } else {
                await ResidentService.create(formData);
                Alert.alert('Success', 'Resident created successfully');
            }
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to save resident');
        } finally {
            setLoading(false);
        }
    };

    const getSelectedUnit = () => {
        const unit = units.find(u => u.id === formData.unitId);
        return unit ? `Unit ${unit.unitNumber}` : 'Select Unit';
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
                    {id ? 'Edit Resident' : 'New Resident'}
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

                <View className="mb-6">
                    <Text className="text-gray-700 font-bold mb-2">Unit</Text>
                    <TouchableOpacity
                        onPress={() => setShowUnitPicker(true)}
                        className="bg-white border border-gray-300 rounded-lg p-4"
                    >
                        <Text className="text-gray-800">{getSelectedUnit()}</Text>
                    </TouchableOpacity>
                </View>

                <Modal
                    visible={showUnitPicker}
                    animationType="slide"
                    transparent={true}
                >
                    <View className="flex-1 justify-end bg-black/50">
                        <View className="bg-white rounded-t-3xl p-6 h-1/2">
                            <View className="flex-row justify-between items-center mb-4">
                                <Text className="text-xl font-bold">Select Unit</Text>
                                <TouchableOpacity onPress={() => setShowUnitPicker(false)}>
                                    <Text className="text-blue-500">Close</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView>
                                <TouchableOpacity
                                    onPress={() => {
                                        setFormData({ ...formData, unitId: undefined });
                                        setShowUnitPicker(false);
                                    }}
                                    className="p-4 border-b border-gray-100"
                                >
                                    <Text className="text-lg text-gray-500 italic">No Unit</Text>
                                </TouchableOpacity>
                                {units.map(unit => (
                                    <TouchableOpacity
                                        key={unit.id}
                                        onPress={() => {
                                            setFormData({ ...formData, unitId: unit.id });
                                            setShowUnitPicker(false);
                                        }}
                                        className="p-4 border-b border-gray-100"
                                    >
                                        <Text className="text-lg text-gray-800">Unit {unit.unitNumber}</Text>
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

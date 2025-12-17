import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, ActivityIndicator } from 'react-native';

import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { IncidentListScreen } from '../screens/Incidents/IncidentListScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { CondominiumListScreen } from '../screens/Condos/CondominiumListScreen';
import { CondominiumFormScreen } from '../screens/Condos/CondominiumFormScreen';
import { UnitListScreen } from '../screens/Units/UnitListScreen';
import { UnitFormScreen } from '../screens/Units/UnitFormScreen';
import { ResidentListScreen } from '../screens/Residents/ResidentListScreen';
import { ResidentFormScreen } from '../screens/Residents/ResidentFormScreen';
import { AdminListScreen } from '../screens/Admins/AdminListScreen';
import { AdminFormScreen } from '../screens/Admins/AdminFormScreen';
import { useAuthStore } from '../store/authStore';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
    const { user, isLoading, loadUser } = useAuthStore();

    useEffect(() => {
        loadUser();
    }, []);

    if (isLoading) {
        return (
            <View className="flex-1 items-center justify-center bg-white">
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {user ? (
                    <>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="IncidentList" component={IncidentListScreen} options={{ headerShown: true, title: 'Incidencias' }} />
                        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: true, title: 'Mi Perfil' }} />

                        {/* Condominiums */}
                        <Stack.Screen name="CondominiumList" component={CondominiumListScreen} options={{ headerShown: false }} />
                        <Stack.Screen name="CondominiumForm" component={CondominiumFormScreen} options={{ headerShown: false }} />

                        {/* Units */}
                        <Stack.Screen name="UnitList" component={UnitListScreen} options={{ headerShown: false }} />
                        <Stack.Screen name="UnitForm" component={UnitFormScreen} options={{ headerShown: false }} />

                        {/* Residents */}
                        <Stack.Screen name="ResidentList" component={ResidentListScreen} options={{ headerShown: false }} />
                        <Stack.Screen name="ResidentForm" component={ResidentFormScreen} options={{ headerShown: false }} />

                        {/* Admins */}
                        <Stack.Screen name="AdminList" component={AdminListScreen} options={{ headerShown: false }} />
                        <Stack.Screen name="AdminForm" component={AdminFormScreen} options={{ headerShown: false }} />
                    </>
                ) : (
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: true, title: 'Register' }} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

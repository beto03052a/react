import React, { useState } from 'react';
import { View, Text, Alert, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { AuthService } from '../services/auth';
import { useAuthStore } from '../store/authStore';

export const LoginScreen = () => {
    const navigation = useNavigation<any>();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const login = useAuthStore((state) => state.login);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsLoading(true);
        try {
            const response = await AuthService.login({
                email: email.trim().toLowerCase(),
                password: password.trim()
            });
            await login(response);
            // Navigation is handled by the RootNavigator listening to user state
        } catch (e: any) {
            Alert.alert('Login Failed', e.message || 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <Text className="text-3xl font-bold text-center mb-10 text-gray-900">
                    Welcome Back
                </Text>

                <Input
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Input
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <View className="mt-6">
                    <Button
                        title="Login"
                        onPress={handleLogin}
                        isLoading={isLoading}
                    />
                </View>

                <View className="mt-4">
                    <Button
                        title="Don't have an account? Register"
                        onPress={() => navigation.navigate('Register')}
                        variant="secondary"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

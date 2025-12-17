import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

interface ButtonProps {
    title: string;
    onPress: () => void;
    isLoading?: boolean;
    variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    isLoading,
    variant = 'primary',
}) => {
    const baseStyle = "py-3 rounded-lg items-center justify-center";
    const bgStyle = variant === 'primary' ? "bg-blue-600" : "bg-transparent";
    const textStyle = variant === 'primary' ? "text-white font-bold text-lg" : "text-blue-600 font-semibold";

    return (
        <TouchableOpacity
            className={`${baseStyle} ${bgStyle} ${isLoading ? 'opacity-70' : ''}`}
            onPress={onPress}
            disabled={isLoading}
        >
            {isLoading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text className={textStyle}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

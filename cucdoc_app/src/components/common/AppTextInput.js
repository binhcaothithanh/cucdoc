import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Styles } from './style';

export default function AppTextInput({
    label,
    value,
    onChangeText,
    placeholder,
    multiline = false,
    secureTextEntry = false,
    keyboardType = 'default',
    style,
}) {
    return (
        <View style={Styles.inputFieldGroup}>
            {!!label && <Text style={Styles.fieldLabel}>{label}</Text>}
            <TextInput
                style={[
                    multiline ? Styles.popupMultilineInput : Styles.popupInput,
                    style,
                ]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                multiline={multiline}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
            />
        </View>
    );
}
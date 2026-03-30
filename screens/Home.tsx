import React, {useState} from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

import { useSelector, useDispatch } from 'react-redux';
import { INCREASE, DECREASE } from '../redux/countAction';
import { RootState } from '../redux/store';

const Home = () => {
    const count = useSelector((state: RootState) => state.count.count);
    const dispatch = useDispatch();

    const handleIncrease = () => {
        console.log('Increase button pressed');
        dispatch(INCREASE());
    };

    const handleDecrease = () => {
        console.log('Decrease button pressed');
        dispatch(DECREASE());
    };

    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
            <Text style={styles.title}>Counter App via Redux</Text>
            </View>
            <View style={styles.buttonContainer}>
                <Text>Counter: </Text>
                <Text>{count}</Text>
                <TouchableOpacity style={styles.button} onPress={handleIncrease}>
                    <Text style={styles.buttonText}>Increase</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleDecrease}>
                    <Text style={styles.buttonText}>Decrease</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
    },
    titleContainer: {
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
    },
    button: {
        backgroundColor: '#007bff',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Home;


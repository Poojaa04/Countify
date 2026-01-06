import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import WelcomeScreen from './WelcomeScreen';

const SplashScreen = ({ navigation }: { navigation: any }) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Welcome Screen');
    }, 2000);
  }, []);

  return(
   <SafeAreaView style = {styles.container}> 
   <Text style = {styles.title}>Countify</Text>
   </SafeAreaView>
  ) 
};

const styles = StyleSheet.create({
    container:{
     backgroundColor:"black",
     flex:1,
     alignItems:'center',
     justifyContent:'center'
    },
    title:{
        color:'white',
        fontSize:50,
        textAlign:'center'
    }
});

export default SplashScreen;

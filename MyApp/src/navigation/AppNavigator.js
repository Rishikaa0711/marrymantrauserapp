import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import EventSelectionScreen from '../screens/EventSelectionScreen';
import BookingOptionsScreen from '../screens/BookingOptionsScreen';
import MarriageFormScreen from '../screens/MarriageFormScreen';
import WeddingPackagesScreen from '../screens/WeddingPackagesScreen';
import PhotographyAssignmentScreen from '../screens/PhotographyAssignmentScreen';
import PackagesGalleryScreen from '../screens/PackagesGalleryScreen';
import PackageDetailScreen from '../screens/PackageDetailScreen';
import VenueDetailScreen from '../screens/VenueDetailScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import PaymentPolicyScreen from '../screens/PaymentPolicyScreen';
import BookingConfirmationScreen from '../screens/BookingConfirmationScreen';
import CityManagerContactScreen from '../screens/CityManagerContactScreen';
import GiftUploadScreen from '../screens/GiftUploadScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
          animation: 'slide_from_right',
        }}>
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen}
          options={{
            gestureEnabled: false,
          }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{
            gestureEnabled: false,
          }}
        />
        <Stack.Screen 
          name="EventSelection" 
          component={EventSelectionScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="BookingOptions" 
          component={BookingOptionsScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="MarriageForm" 
          component={MarriageFormScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="WeddingPackages" 
          component={WeddingPackagesScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="PhotographyAssignment" 
          component={PhotographyAssignmentScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="PackagesGallery" 
          component={PackagesGalleryScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="PackageDetail" 
          component={PackageDetailScreen}
          options={{
            gestureEnabled: true,
          }}
        />
        <Stack.Screen 
          name="VenueDetail" 
          component={VenueDetailScreen}
          options={{
            gestureEnabled: true,
          }}
        />
          <Stack.Screen
            name="ServiceDetail"
            component={ServiceDetailScreen}
            options={{
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="PaymentPolicy"
            component={PaymentPolicyScreen}
            options={{
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="BookingConfirmation"
            component={BookingConfirmationScreen}
            options={{
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="CityManagerContact"
            component={CityManagerContactScreen}
            options={{
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="GiftUpload"
            component={GiftUploadScreen}
            options={{
              gestureEnabled: true,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  };

  export default AppNavigator;

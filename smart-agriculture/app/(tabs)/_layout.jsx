import {MyTabBar} from '@/components/MyTabBar'
import { Tabs } from 'expo-router';
import React from 'react';

const MyTabs = () => {
  return (
    <Tabs tabBar={(props) => <MyTabBar {...props} />} style={{ flex: 1 , alignItems: 'center'}}>
      <Tabs.Screen name="index" options={{title: "Home"}}/>
      <Tabs.Screen name="explore" options={{title: "Explore"}}/>
      <Tabs.Screen name="profile" options={{title: "Profile"}}/>
    </Tabs>
    
  );
}

export default MyTabs
import React, { useState } from 'react';
import { StyleSheet, View, Text, Dimensions, TouchableOpacity, ImageBackground, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../src/data';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  return (
    <View style={styles.container}>
      {/* 1. MAP CANVAS AREA */}
      <ImageBackground 
        source={require('../../assets/images/illustrated_map.png')} 
        style={styles.mapBg}
      >
        {/* Player Icon (Rosevelt) */}
        <View style={styles.playerMarker}>
            <View style={styles.nameTag}>
                <Text style={styles.nameTagText}>Rosevelt</Text>
            </View>
            <View style={styles.playerCircle}>
                <Text style={{fontSize: 24}}>📍</Text>
            </View>
        </View>

        {/* Example Landmark (Warty Pig) */}
        <TouchableOpacity style={styles.landmarkIcon}>
            <View style={styles.iconBox}>
               <Text style={{fontSize: 28}}>🐗</Text>
            </View>
            <Text style={styles.landmarkLabel}>Warty Pig</Text>
        </TouchableOpacity>
      </ImageBackground>

      {/* 2. TOP APP BAR */}
      <SafeAreaView style={styles.header} pointerEvents="box-none">
        <View style={styles.headerContent}>
            <View style={styles.headerInfo}>
                <Text style={styles.headerTitle}>5/24 Discovered</Text>
                <Text style={styles.headerSubtitle}>EXPLORER RANK: SCOUT</Text>
            </View>
            <View style={styles.avatarCircle}>
                <Text style={{fontSize: 20}}>🧔</Text>
            </View>
        </View>
      </SafeAreaView>

      {/* 3. QUEST CARD OVERLAY */}
      <View style={styles.bottomOverlay}>
        <View style={styles.questCard}>
            <View style={styles.questHeader}>
                <View style={{flex: 1}}>
                    <Text style={styles.questLabel}>ACTIVE QUEST</Text>
                    <Text style={styles.questTitle}>Find the Visayan Warty Pig</Text>
                </View>
                <View style={styles.cameraBtn}>
                     <Text style={{fontSize: 20}}>📷</Text>
                </View>
            </View>
            
            <Text style={styles.questDescription}>
                Head northwest toward the Muddy Ravine. Use your lens to document the species!
            </Text>

            {/* XP PROGRESS BAR */}
            <View style={styles.xpSection}>
                <View style={styles.xpHeader}>
                    <Text style={styles.xpText}>Quest Progress</Text>
                    <Text style={styles.xpText}>75%</Text>
                </View>
                <View style={styles.xpBarBg}>
                    <View style={[styles.xpBarFill, { width: '75%' }]} />
                </View>
            </View>
        </View>
      </View>

      {/* 4. DIRECTIONAL CONTROLS (Floating Right) */}
      <View style={styles.controlsContainer}>
          <TouchableOpacity style={styles.chunkyBtn}><Text>🔼</Text></TouchableOpacity>
          <View style={{flexDirection: 'row', gap: 10}}>
            <TouchableOpacity style={styles.chunkyBtn}><Text>◀️</Text></TouchableOpacity>
            <TouchableOpacity style={styles.chunkyBtn}><Text>🔽</Text></TouchableOpacity>
            <TouchableOpacity style={styles.chunkyBtn}><Text>▶️</Text></TouchableOpacity>
          </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4ed' },
  mapBg: { width, height, justifyContent: 'center', alignItems: 'center' },
  
  // TOP BAR
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50 },
  headerContent: { 
    backgroundColor: '#f9faf2ee', 
    marginHorizontal: 20, 
    padding: 15, 
    borderRadius: 15, 
    borderBottomWidth: 4, 
    borderBottomColor: '#154212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 5
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#154212' },
  headerSubtitle: { fontSize: 10, color: '#5a4229', fontWeight: 'bold', letterSpacing: 1 },
  avatarCircle: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: '#154212', justifyContent: 'center', alignItems: 'center' },

  // QUEST CARD
  bottomOverlay: { position: 'absolute', bottom: 110, left: 20, right: 100 },
  questCard: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    padding: 15, 
    borderWidth: 2, 
    borderColor: '#735a3e',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 }
  },
  questHeader: { flexDirection: 'row', marginBottom: 10 },
  questLabel: { fontSize: 10, fontWeight: 'bold', color: '#5a4229' },
  questTitle: { fontSize: 18, fontWeight: 'bold', color: '#154212' },
  cameraBtn: { backgroundColor: '#fdd9b7', padding: 8, borderRadius: 10, borderWidth: 2, borderColor: '#735a3e' },
  questDescription: { fontSize: 12, color: '#42493e', marginBottom: 15 },
  
  // XP BAR
  xpSection: { marginTop: 5 },
  xpHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  xpText: { fontSize: 10, fontWeight: 'bold', color: '#154212' },
  xpBarBg: { height: 10, backgroundColor: '#edefe7', borderRadius: 5, overflow: 'hidden', borderWidth: 1, borderColor: '#c2c9bb' },
  xpBarFill: { height: '100%', backgroundColor: '#154212' },

  // CONTROLS
  controlsContainer: { position: 'absolute', bottom: 120, right: 20, alignItems: 'center', gap: 10 },
  chunkyBtn: { 
    width: 50, 
    height: 50, 
    backgroundColor: '#154212', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#002201'
  },

  // MARKERS
  playerMarker: { alignItems: 'center' },
  nameTag: { backgroundColor: 'white', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 2, borderColor: '#154212', marginBottom: 5 },
  nameTagText: { fontSize: 12, fontWeight: 'bold', color: '#154212' },
  playerCircle: { width: 48, height: 48, backgroundColor: '#154212', borderRadius: 24, borderWidth: 4, borderColor: '#bcf0ae', justifyContent: 'center', alignItems: 'center' },
  
  landmarkIcon: { position: 'absolute', top: '30%', left: '20%', alignItems: 'center' },
  iconBox: { width: 56, height: 56, backgroundColor: '#fdd9b7', borderRadius: 12, borderWidth: 2, borderColor: '#291803', justifyContent: 'center', alignItems: 'center', elevation: 4 },
  landmarkLabel: { fontSize: 10, fontWeight: 'bold', marginTop: 5, backgroundColor: 'white', paddingHorizontal: 5, borderRadius: 5 }
});
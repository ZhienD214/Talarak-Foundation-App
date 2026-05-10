import React, { useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Modal,
  Dimensions,
  Image,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useShellNav } from '../ShellNavContext';

import { useUser } from '../../src/UserContext';
import { GAME_CONFIG } from '../../src/gameConfig';
import { ANIMAL_DETAILS } from '../../src/data';
import { zooTheme } from '../../src/zooTheme';

const { width, height } = Dimensions.get('window');

const STEP_SIZE = 25;


const CAGES = GAME_CONFIG.ANIMALS.map((animal) => {
  // Keep the existing layout behavior: fixed positions per animal id
  const preset: Record<string, { x: number; y: number; emoji: string }> = {
    warty_pig: { x: width * 0.5, y: height * 0.35, emoji: animal.emoji },
    spotted_deer: { x: width * 0.3, y: height * 0.2, emoji: animal.emoji },
    hornbill: { x: width * 0.2, y: height * 0.15, emoji: animal.emoji },
    dove: { x: width * 0.65, y: height * 0.3, emoji: animal.emoji },
    tarsier: { x: width * 0.45, y: height * 0.42, emoji: animal.emoji },
  };

  const p = preset[animal.id] ?? { x: width * 0.5, y: height * 0.35, emoji: animal.emoji };

  return {
    id: animal.id,
    name: animal.name,
    x: p.x,
    y: p.y,
    width: 70,
    height: 70,
    xp: animal.xp,
    emoji: p.emoji,
  };
});

export default function TalarakApp() {

  const { addXP, user, userLevel, discoverAnimal } = useUser();

  const router = useRouter();
  const { setTab } = useShellNav();
  
  const [isLoading, setIsLoading] = useState(true);
  const [charPos, setCharPos] = useState({ x: width / 2, y: height * 0.35 });
  // BUGFIX: wire discovery to the single source of truth in UserContext
  const discovered = user.discoveredAnimals;

  const [activeDiscovery, setActiveDiscovery] = useState<any>(null);


  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // --- 2. MOVEMENT LOGIC ---
  const move = (direction: 'up' | 'down' | 'left' | 'right') => {
    let { x, y } = charPos;
    if (direction === 'up') y -= STEP_SIZE;
    if (direction === 'down') y += STEP_SIZE;
    if (direction === 'left') x -= STEP_SIZE;
    if (direction === 'right') x += STEP_SIZE;

    // Check Geofence/Collision
    let isBlocked = false;
    CAGES.forEach(cage => {
      const isInside = x > cage.x - 20 && x < cage.x + cage.width && y > cage.y - 20 && y < cage.y + cage.height;

      if (isInside) {
        isBlocked = true;
        if (!discovered.includes(cage.id)) {
          setActiveDiscovery(cage);
          // Award XP + persist discovery via UserContext
          // (also prevents duplicates due to context dedupe)
          discoverAnimal(cage.id);

          addXP(cage.xp);

        }
      }
    });

    if (!isBlocked) setCharPos({ x, y });
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Image 
          source={require('../../assets/images/loading.gif')} 
          style={styles.loadingGif}
          resizeMode="contain"
        />
        <Text style={styles.loadingText}>TALARAK</Text>
        <Text style={styles.loadingSub}>Loading Sanctuary...</Text>
      </View>
    );
  }

  const allDiscovered = discovered.length === GAME_CONFIG.TOTAL_ANIMALS;

  const progressMessage = allDiscovered 
    ? '🏆 Sanctuary champion — you\'ve found them all!' 
    : `Explore to discover more sanctuary species...`;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* HEADER SECTION */}
        <View style={styles.headerContainer}>
          <View style={styles.headerLeft}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoEmoji}>🌿</Text>
            </View>
            <View style={styles.headerText}>
              <Text style={styles.talarakTitle}>TALARAK</Text>
              <Text style={styles.headerSubtitle}>Hi, {user.name || 'Explorer'} • {user.age ? `adult` : 'Player'}</Text>
            </View>
          </View>

          {/* Shell owns menu/settings UX; map header should not show navigation icons */}
          <View />
        </View>

        {/* MAP SECTION */}
        <View style={styles.mapSection}>
          <ImageBackground 
            source={require('../../assets/images/map_illustrated.png')} 
            style={styles.mapBackground}
            resizeMode="contain" 
          >
            {/* Discovery Markers */}
            {CAGES.map(cage => discovered.includes(cage.id) && (
              <View key={cage.id} style={[styles.discoveredLabel, { top: cage.y - 80, left: cage.x - 40 }]}>
                <Text style={styles.labelText}>{cage.name}</Text>
              </View>
            ))}

            {/* Player Character */}
            <View style={[styles.character, { left: charPos.x - 15, top: charPos.y - 15 }]}>
              <Text style={{ fontSize: 35 }}>🚶</Text>
            </View>
          </ImageBackground>
        </View>

        {/* HINT TEXT */}
        <Text style={styles.hintText}>Use arrow keys / WASD or the D-pad to explore.</Text>

        {/* D-PAD CONTROLS */}
        <View style={styles.dpadWrapper}>
          <TouchableOpacity style={styles.dpadBtn} onPress={() => move('up')}>
            <Text style={styles.dpadArrow}>▲</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', gap: 20, marginVertical: 10 }}>
            <TouchableOpacity style={styles.dpadBtn} onPress={() => move('left')}>
              <Text style={styles.dpadArrow}>◀</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dpadCenterBtn} onPress={() => {}}>
              <View style={styles.dpadCenter} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.dpadBtn} onPress={() => move('right')}>
              <Text style={styles.dpadArrow}>▶</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.dpadBtn} onPress={() => move('down')}>
            <Text style={styles.dpadArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* DISCOVERY PROGRESS SECTION */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>DISCOVERY PROGRESS</Text>
          </View>
          <View style={styles.progressContent}>
            <Text style={styles.progressNumber}>{discovered.length}/{GAME_CONFIG.TOTAL_ANIMALS}</Text>

              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    {
                      width: `${(discovered.length / GAME_CONFIG.TOTAL_ANIMALS) * 100}%`,
                    },
                  ]}
                />
              </View>

            <Text style={styles.progressMessage}>
              {progressMessage}
            </Text>
          </View>
        </View>
      </ScrollView>


      {/* DISCOVERY MODAL */}
      <Modal visible={!!activeDiscovery} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.discoveryCard}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setActiveDiscovery(null)}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
            <Text style={{fontSize: 60, marginBottom: 15}}>{activeDiscovery?.emoji}</Text>
            <Text style={styles.animalName}>{activeDiscovery?.name}</Text>
            <Text style={styles.badgeLabel}>Critically Endangered</Text>
            <TouchableOpacity style={styles.learnBtn} onPress={() => setActiveDiscovery(null)}>
              <Text style={{color: '#2D5A27', fontWeight: 'bold'}}>📚 Learn</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.collectBtn} onPress={() => setActiveDiscovery(null)}>
              <Text style={{color: 'white', fontWeight: 'bold'}}>✓ Collect +{activeDiscovery?.xp} XP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#e8f0e6'
  },
  scrollContent: {
    paddingBottom: 20,
  },
  loadingContainer: { 
    flex: 1, 
    backgroundColor: '#fff', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  loadingGif: { 
    width: 200, 
    height: 200, 
    marginBottom: 20 
  },
  loadingText: { 
    fontSize: 32, 
    fontWeight: '900', 
    color: '#2D5A27' 
  },
  loadingSub: { 
    color: '#666', 
    marginTop: 10, 
    letterSpacing: 2 
  },

  // HEADER STYLES
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#2D5A27',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#2D5A27',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoEmoji: {
    fontSize: 28,
  },
  headerText: {
    flex: 1,
  },
  talarakTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#2D5A27',
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  headerBtnIcon: {
    fontSize: 20,
  },

  // MAP STYLES
  mapSection: {
    height: 380,
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  mapBackground: { 
    flex: 1,
    width: '100%',
  },
  character: { 
    position: 'absolute', 
    zIndex: 10 
  },
  discoveredLabel: { 
    position: 'absolute', 
    backgroundColor: '#fff', 
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8, 
    borderWidth: 2, 
    borderColor: '#2D5A27',
    zIndex: 5,
  },
  labelText: { 
    fontSize: 11, 
    fontWeight: '700', 
    color: '#2D5A27',
    textAlign: 'center',
  },

  // HINT TEXT
  hintText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
    fontWeight: '500',
  },

  // D-PAD STYLES
  dpadWrapper: { 
    alignItems: 'center',
    marginBottom: 24,
  },
  dpadBtn: { 
    width: 50, 
    height: 50, 
    backgroundColor: '#2D5A27', 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    elevation: 3,
  },
  dpadCenterBtn: {
    width: 50,
    height: 50,
    backgroundColor: '#2D5A27',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  dpadCenter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  dpadArrow: { 
    color: 'white', 
    fontSize: 20,
    fontWeight: 'bold',
  },

  // PROGRESS SECTION
  progressSection: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: '#2D5A27',
    borderRadius: 16,
    padding: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  progressHeader: {
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 1,
  },
  progressContent: {
    alignItems: 'center',
  },
  progressNumber: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 8,
  },
  progressBarContainer: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#ffd700',
  },
  progressMessage: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    opacity: 0.95,
  },

  // SETTINGS MODAL
  menuOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'flex-end' 
  },
  menuContainer: { 
    backgroundColor: '#fff', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    padding: 30 
  },
  menuTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  menuItem: { 
    paddingVertical: 20, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  menuItemText: { 
    fontSize: 16, 
    fontWeight: '600',
    color: '#1b1b1b',
  },
  closeMenu: { 
    marginTop: 20, 
    alignItems: 'center' 
  },
  closeMenuText: { 
    color: '#2D5A27', 
    fontWeight: 'bold',
    fontSize: 16,
  },

  // DISCOVERY MODAL
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.85)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  discoveryCard: { 
    width: '85%', 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 24, 
    alignItems: 'center',
    elevation: 8,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 24,
    color: '#666',
    fontWeight: 'bold',
  },
  animalName: { 
    fontSize: 22, 
    fontWeight: '800', 
    marginVertical: 8,
    color: '#1b1b1b',
  },
  badgeLabel: {
    backgroundColor: '#ff4444',
    color: '#fff',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 16,
  },
  learnBtn: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  collectBtn: { 
    backgroundColor: '#2D5A27', 
    paddingVertical: 12, 
    paddingHorizontal: 20, 
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  }
});
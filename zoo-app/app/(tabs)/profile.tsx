import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useUser } from '../../src/UserContext';
import { COLORS } from '../../src/data';
import { GAME_CONFIG } from '../../src/gameConfig';

export default function ProfileScreen() {
  const { user, userLevel, xpProgress, completionPercentage } = useUser();

  const isAchievementUnlocked = (achievementId: string) => {
    return user.unlockedAchievements.includes(achievementId);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarEmoji}>{user.gender === 'girl' ? '👧' : '👦'}</Text>
        </View>
        <Text style={styles.name}>{user.name || 'Explorer'}</Text>
        <View style={styles.levelBadge}>
          <Text style={styles.levelIcon}>⭐</Text>
          <Text style={styles.levelText}>Level {userLevel}</Text>
        </View>
      </View>

      {/* Stats Overview */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>🦁</Text>
          <Text style={styles.statNumber}>
            {user.discoveredAnimals.length}/{GAME_CONFIG.TOTAL_ANIMALS}
          </Text>
          <Text style={styles.statLabel}>Discovered</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>🧠</Text>
          <Text style={styles.statNumber}>{user.completedQuizzes.length}</Text>
          <Text style={styles.statLabel}>Quizzes</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>🔥</Text>
          <Text style={styles.statNumber}>{user.currentStreak}</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
      </View>

      {/* XP Progress Section */}
      <View style={styles.xpCard}>
        <View style={styles.xpHeader}>
          <Text style={styles.xpLabel}>Experience Progress</Text>
          <Text style={styles.xpValue}>{user.xp} XP</Text>
        </View>

        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${xpProgress * 100}%` }]} />
        </View>

        <Text style={styles.nextLevelText}>
          {Math.floor((1 - xpProgress) * 500)} XP until Level {userLevel + 1}
        </Text>
      </View>

      {/* Achievements Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Achievements</Text>
        <View style={styles.achievementsGrid}>
          {GAME_CONFIG.ACHIEVEMENTS.map((achievement) => (
            <TouchableOpacity
              key={achievement.id}
              style={[
                styles.achievementItem,
                !isAchievementUnlocked(achievement.id) && styles.lockedAchievement,
              ]}
            >
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <Text style={styles.achievementName}>{achievement.name}</Text>
              <Text style={styles.achievementDesc}>{achievement.description}</Text>
              {isAchievementUnlocked(achievement.id) && (
                <View style={styles.unlockedBadge}>
                  <Text style={styles.unlockedText}>✓ Unlocked</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Discoveries Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🦁 Animal Collection ({completionPercentage.toFixed(0)}%)</Text>
        <View style={styles.discoveryGrid}>
          {GAME_CONFIG.ANIMALS.map((animal) => (
            <View
              key={animal.id}
              style={[
                styles.discoveryItem,
                !user.discoveredAnimals.includes(animal.id) && styles.lockedItem,
              ]}
            >
              <Text style={styles.itemEmoji}>{animal.emoji}</Text>
              <Text style={styles.itemText}>{animal.name}</Text>
              <Text style={styles.itemStatus}>{animal.status}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Play Statistics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Statistics</Text>
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statRowLabel}>Total Steps</Text>
            <Text style={styles.statRowValue}>{user.totalSteps}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statRow}>
            <Text style={styles.statRowLabel}>Play Time</Text>
            <Text style={styles.statRowValue}>{user.totalPlayTime} min</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statRow}>
            <Text style={styles.statRowLabel}>Days Active</Text>
            <Text style={styles.statRowValue}>{user.currentStreak}</Text>
          </View>
        </View>
      </View>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 8,
    borderWidth: 4,
    borderColor: COLORS.primary,
  },
  avatarEmoji: {
    fontSize: 50,
  },
  name: {
    color: 'white',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
  },
  levelBadge: {
    backgroundColor: COLORS.gold ?? COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    elevation: 3,
  },
  levelIcon: {
    fontSize: 16,
  },
  levelText: {
    color: COLORS.primary,
    fontWeight: '900',
    fontSize: 14,
  },

  statsGrid: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    elevation: 3,
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 11,
    color: (COLORS as any).textLight ?? COLORS.primary,
    fontWeight: '600',
    marginTop: 4,
  },

  xpCard: {
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  xpLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: (COLORS as any).textLight ?? COLORS.primary,
  },
  xpValue: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.primary,
  },
  progressBarBackground: {
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  nextLevelText: {
    fontSize: 12,
    color: (COLORS as any).textLight ?? '#666',
    textAlign: 'center',
    fontWeight: '500',
  },

  section: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 12,
    letterSpacing: 0.5,
  },

  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementItem: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  lockedAchievement: {
    opacity: 0.5,
    borderColor: '#ccc',
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 6,
  },
  achievementName: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 10,
    color: (COLORS as any).textLight ?? '#666',
    textAlign: 'center',
    marginBottom: 6,
  },
  unlockedBadge: {
    backgroundColor: COLORS.primary,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  unlockedText: {
    color: 'white',
    fontSize: 9,
    fontWeight: '700',
  },

  discoveryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  discoveryItem: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  lockedItem: {
    opacity: 0.4,
    borderColor: '#ccc',
  },
  itemEmoji: {
    fontSize: 32,
    marginBottom: 6,
  },
  itemText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  itemStatus: {
    fontSize: 10,
    color: (COLORS as any).warning ?? '#FFA726',
    fontWeight: '600',
    marginTop: 4,
  },

  statsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  statRowLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: (COLORS as any).textLight ?? '#666',
  },
  statRowValue: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
  },

  spacer: {
    height: 20,
  },
});


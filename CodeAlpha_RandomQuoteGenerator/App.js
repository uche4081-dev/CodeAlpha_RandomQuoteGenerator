import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
  Share,
} from 'react-native';
import { quotes } from './data/quotes';

const categories = ['All', 'Growth', 'Life', 'Discipline', 'Resilience', 'Confidence', 'Love'];

const reflectionPrompts = [
  'What is one small thing you can do today to move forward?',
  'Which part of this message do you need to hear right now?',
  'What is something you can give yourself credit for today?',
  'How could you put this thought into practice this week?',
  'What is one thing you can let go of today?',
];

function pickRandom(list, currentId) {
  const choices = list.filter((item) => item.id !== currentId);
  const source = choices.length ? choices : list;
  return source[Math.floor(Math.random() * source.length)];
}

export default function App() {
  const [category, setCategory] = useState('All');
  const [currentQuote, setCurrentQuote] = useState(() => pickRandom(quotes));
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [quoteCount, setQuoteCount] = useState(1);
  const [prompt, setPrompt] = useState(
    reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)]
  );

  const visibleQuotes = useMemo(
    () => category === 'All' ? quotes : quotes.filter((q) => q.category === category),
    [category]
  );

  const isFavorite = favorites.some((q) => q.id === currentQuote.id);

  const showNewQuote = () => {
    const next = pickRandom(visibleQuotes, currentQuote.id);
    setCurrentQuote(next);
    setQuoteCount((count) => count + 1);
    setPrompt(reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)]);
  };

  const changeCategory = (nextCategory) => {
    setCategory(nextCategory);
    setShowFavorites(false);
    const nextList = nextCategory === 'All'
      ? quotes
      : quotes.filter((q) => q.category === nextCategory);
    setCurrentQuote(pickRandom(nextList, currentQuote.id));
  };

  const toggleFavorite = () => {
    setFavorites((saved) =>
      saved.some((q) => q.id === currentQuote.id)
        ? saved.filter((q) => q.id !== currentQuote.id)
        : [...saved, currentQuote]
    );
  };

  const shareQuote = async () => {
    try {
      await Share.share({
        message: `“${currentQuote.text}”\n— ${currentQuote.author}\n\nA thought from Momentum.`,
      });
    } catch (error) {
      // The app remains usable if sharing is cancelled or unavailable.
    }
  };

  const displayedQuote = showFavorites
    ? (favorites[0] || currentQuote)
    : currentQuote;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#EAF5FF" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View style={styles.logoDot} />
          <Text style={styles.brand}>MOMENTUM</Text>
          <Text style={styles.tagline}>A little space to breathe and begin again.</Text>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.eyebrow}>{showFavorites ? 'YOUR COLLECTION' : 'A MOMENT FOR YOU'}</Text>
          <Text style={styles.heading}>{showFavorites ? 'Saved thoughts' : 'Let the day unfold.'}</Text>
        </View>

        {!showFavorites && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => changeCategory(item)}
                style={[styles.categoryChip, category === item && styles.categoryChipActive]}
              >
                <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {showFavorites ? (
          <View style={styles.favoritesCard}>
            {favorites.length === 0 ? (
              <Text style={styles.emptyText}>Your saved quotes will find a home here. Tap the heart on a quote to keep it.</Text>
            ) : favorites.map((item) => (
              <View key={item.id} style={styles.savedQuote}>
                <Text style={styles.savedQuoteText}>“{item.text}”</Text>
                <Text style={styles.savedAuthor}>— {item.author}</Text>
                <TouchableOpacity
                  onPress={() => setFavorites((saved) => saved.filter((q) => q.id !== item.id))}
                >
                  <Text style={styles.removeText}>Remove from saved</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.quoteCard}>
            <Text style={styles.quoteMark}>“</Text>
            <Text style={styles.quoteText}>{currentQuote.text}</Text>
            <View style={styles.cardBottom}>
              <View style={styles.authorRule} />
              <Text style={styles.authorName}>{currentQuote.author}</Text>
              <Text style={styles.categoryLabel}>{currentQuote.category.toUpperCase()}</Text>
            </View>
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.iconButton} onPress={toggleFavorite} accessibilityLabel="Save quote">
                <Text style={styles.actionIcon}>{isFavorite ? '♥' : '♡'}</Text>
                <Text style={styles.actionLabel}>{isFavorite ? 'Saved' : 'Save'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton} onPress={shareQuote} accessibilityLabel="Share quote">
                <Text style={styles.actionIcon}>↗</Text>
                <Text style={styles.actionLabel}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {!showFavorites && (
          <View style={styles.reflectionBox}>
            <Text style={styles.reflectionLabel}>A GENTLE REMINDER</Text>
            <Text style={styles.reflectionText}>{prompt}</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={showFavorites ? () => setShowFavorites(false) : showNewQuote}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>{showFavorites ? 'Back to quotes' : 'New Quote'}</Text>
          <Text style={styles.buttonArrow}>↗</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoritesToggle}
          onPress={() => setShowFavorites((value) => !value)}
        >
          <Text style={styles.favoritesToggleText}>
            {showFavorites ? '← Back to today’s quote' : `♡  Your saved quotes (${favorites.length})`}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>QUOTE {String(quoteCount).padStart(2, '0')}  ·  TAKE YOUR TIME</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#EAF5FF' },
  container: { flexGrow: 1, paddingHorizontal: 23, paddingTop: 25, paddingBottom: 25 },
  header: { alignItems: 'center', marginBottom: 35 },
  logoDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#69AEEB', marginBottom: 10 },
  brand: { color: '#355574', fontSize: 12, fontWeight: '800', letterSpacing: 4 },
  tagline: { color: '#8299AE', fontSize: 12, marginTop: 9, textAlign: 'center' },
  sectionHeading: { marginBottom: 18 },
  eyebrow: { color: '#6C9CC5', fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  heading: { color: '#243B53', fontSize: 27, fontWeight: '700', marginTop: 7, letterSpacing: -0.6 },
  categoryList: { gap: 8, paddingBottom: 18 },
  categoryChip: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 20, backgroundColor: '#DCEEFF' },
  categoryChipActive: { backgroundColor: '#69AEEB' },
  categoryText: { color: '#52718D', fontSize: 12, fontWeight: '600' },
  categoryTextActive: { color: '#FFFFFF' },
  quoteCard: {
    backgroundColor: '#FFFFFF', borderRadius: 25, paddingHorizontal: 24, paddingTop: 23,
    paddingBottom: 18, minHeight: 310, shadowColor: '#6D91B1',
    shadowOffset: { width: 0, height: 9 }, shadowOpacity: 0.10, shadowRadius: 20, elevation: 3,
  },
  quoteMark: { color: '#8FC5F0', fontSize: 66, lineHeight: 70, height: 52, fontWeight: '700' },
  quoteText: { color: '#243B53', fontSize: 24, lineHeight: 35, fontWeight: '600', letterSpacing: -0.35 },
  cardBottom: { marginTop: 25 },
  authorRule: { width: 34, height: 2, backgroundColor: '#8FC5F0', marginBottom: 12 },
  authorName: { color: '#355574', fontSize: 14, fontWeight: '700' },
  categoryLabel: { color: '#91A7BA', fontSize: 9, letterSpacing: 2, marginTop: 6 },
  actionsRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20, marginTop: 20, borderTopWidth: 1, borderTopColor: '#EEF4F8', paddingTop: 13 },
  iconButton: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  actionIcon: { color: '#5799D0', fontSize: 19 },
  actionLabel: { color: '#71869B', fontSize: 11, fontWeight: '600' },
  reflectionBox: { backgroundColor: '#DCEEFF', borderRadius: 17, padding: 17, marginTop: 18 },
  reflectionLabel: { color: '#6598C2', fontSize: 9, fontWeight: '800', letterSpacing: 1.8, marginBottom: 8 },
  reflectionText: { color: '#466783', fontSize: 13, lineHeight: 20 },
  primaryButton: { backgroundColor: '#69AEEB', minHeight: 55, borderRadius: 16, marginTop: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  buttonArrow: { color: '#FFFFFF', fontSize: 18, marginLeft: 10 },
  favoritesToggle: { alignItems: 'center', paddingVertical: 15 },
  favoritesToggleText: { color: '#527B9D', fontSize: 12, fontWeight: '600' },
  footer: { color: '#91A7BA', fontSize: 9, letterSpacing: 1.8, textAlign: 'center', marginTop: 4 },
  favoritesCard: { backgroundColor: '#FFFFFF', borderRadius: 22, padding: 20, minHeight: 220 },
  emptyText: { color: '#71869B', fontSize: 14, lineHeight: 22, textAlign: 'center', marginTop: 45 },
  savedQuote: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#EEF4F8' },
  savedQuoteText: { color: '#243B53', fontSize: 16, lineHeight: 24, fontWeight: '600' },
  savedAuthor: { color: '#71869B', fontSize: 12, marginTop: 8 },
  removeText: { color: '#5799D0', fontSize: 11, marginTop: 9 },
});

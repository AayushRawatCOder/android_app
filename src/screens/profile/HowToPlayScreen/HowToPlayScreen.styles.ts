import { StyleSheet } from 'react-native';
import { colors, fonts, dimensions } from '../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: '#DC143C',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    height:90
  },
  backButton: {
    padding: 8,
    display:'flex',
    flexDirection:'row',
    alignItems:'center'
  },
  backIcon: {
    fontSize: fonts.sizes.xxl,
    color: colors.text,
    marginRight:10
  },
  title: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  languageSelector: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  languageText: {
    color: colors.white,
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.medium,
  },
  content: {
    flex: 1,
    padding: dimensions.padding.container,
  },
  tutorialsContainer: {
    gap: 20,
  },
  tutorialCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius.card,
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnailContainer: {
    position: 'relative',
    height: 180,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  youtubeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  youtubeIcon: {
    fontSize: 48,
    color: colors.white,
  },
  videoLabel: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  videoLabelText: {
    color: colors.white,
    fontSize: fonts.sizes.xs,
    fontWeight: fonts.weights.medium,
  },
  tutorialInfo: {
    padding: 16,
  },
  tutorialTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.text,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  tutorialDescription: {
    fontSize: fonts.sizes.md,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
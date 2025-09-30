// StarlineTimeSlotDashboard.styles.ts

export const styles = {
  container: {
    flex: 1,
    backgroundColor: '#fff', // White background for the main screen
  },
  
  // --- Header Styles ---
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#DC143C', // Red header color from the image
    // Note: The image header is quite tall, which might be due to implicit padding/height.
  },
  backButton: {
    paddingRight: 15,
  },
  backText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  headerTitle: {
    flex: 1, // Take up remaining space
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    textAlign: 'left',
  },

  // --- Grid/Card Styles ---
  gridContainer: {
    padding: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%', // Approx half the width for two columns with space
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    // Subtle shadow for the card borders as seen in the image
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee', // Very light border
    minHeight: 120, // Ensure cards are rectangular
  },
  cardPlaceholder: {
    width: '48%',
    marginVertical: 8,
    // This makes the last card take up space but remain invisible
  },
  cardIconContainer: {
    // Red circle for the icon background
    backgroundColor: 'white', 
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 2,
    borderColor: '#DC143C', // Red border
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  cardIconText: {
    fontSize: 20,
    color: '#DC143C', // Red icon color
  },
  cardText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#444',
    textAlign: 'center',
  },
};
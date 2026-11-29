class ScreeningResult {
  const ScreeningResult({
    required this.referenceNumber,
    required this.animalSpecies,
    required this.imagePath,
    required this.suspectedConcern,
    required this.confidence,
    required this.reportedSymptoms,
    required this.nextAction,
    required this.veterinaryReferralStatus,
    required this.isPreliminary,
  });

  final String referenceNumber;
  final String animalSpecies;
  final String imagePath;
  final String suspectedConcern;
  final String confidence;
  final List<String> reportedSymptoms;
  final String nextAction;
  final String veterinaryReferralStatus;
  final bool isPreliminary;
}

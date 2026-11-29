class DiseaseReport {
  const DiseaseReport({
    required this.id,
    required this.animalType,
    required this.submissionDate,
    required this.status,
    required this.summary,
    required this.veterinaryReviewStatus,
  });

  final String id;
  final String animalType;
  final String submissionDate;
  final String status;
  final String summary;
  final String veterinaryReviewStatus;
}

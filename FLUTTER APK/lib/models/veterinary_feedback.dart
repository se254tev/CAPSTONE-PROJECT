class VeterinaryFeedback {
  const VeterinaryFeedback({
    required this.id,
    required this.officerName,
    required this.role,
    required this.message,
    required this.timestamp,
    required this.priority,
  });

  final String id;
  final String officerName;
  final String role;
  final String message;
  final String timestamp;
  final String priority;
}

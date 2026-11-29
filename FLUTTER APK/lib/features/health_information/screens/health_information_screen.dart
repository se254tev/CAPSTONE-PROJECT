import 'package:flutter/material.dart';

class HealthInformationScreen extends StatelessWidget {
  const HealthInformationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final sections = [
      const _InfoSection(
        title: 'Common livestock diseases',
        items: [
          'Respiratory irritation in goats and cattle after heavy rains.',
          'Diarrhea caused by stress or poor water hygiene.',
          'Skin irritation and mite activity in poorly cleaned pens.',
        ],
      ),
      const _InfoSection(
        title: 'Observable symptoms',
        items: [
          'Reduced appetite and slower movement.',
          'Nasal discharge, coughing or sneezing.',
          'Loose stool, weakness or skin lesions.',
        ],
      ),
      const _InfoSection(
        title: 'Prevention practices',
        items: [
          'Clean drinking troughs regularly.',
          'Keep pens dry and ventilated.',
          'Prevent overcrowding during wet seasons.',
        ],
      ),
      const _InfoSection(
        title: 'Vaccination information',
        items: [
          'Follow county animal health schedules for preventable diseases.',
          'Records should be kept for each animal.',
        ],
      ),
      const _InfoSection(
        title: 'Animal hygiene',
        items: [
          'Clean bedding frequently.',
          'Inspect skin, eyes and hooves weekly.',
        ],
      ),
      const _InfoSection(
        title: 'Feeding and nutrition',
        items: [
          'Provide clean feed and fresh water daily.',
          'Adjust ration quality when an animal is weak or lactating.',
        ],
      ),
      const _InfoSection(
        title: 'When to contact a veterinarian',
        items: [
          'If symptoms worsen quickly or an animal cannot walk normally.',
          'When there are repeated signs of respiratory distress or diarrhea.',
        ],
      ),
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('Livestock health information'),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(18),
          child: ListView.builder(
            itemCount: sections.length,
            itemBuilder: (context, index) {
              final section = sections[index];
              return Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        section.title,
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                      const SizedBox(height: 12),
                      ...section.items.map(
                        (item) => Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Icon(Icons.check_circle_outline, size: 18),
                              const SizedBox(width: 8),
                              Expanded(child: Text(item)),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              );
            },
          ),
        ),
      ),
    );
  }
}

class _InfoSection {
  const _InfoSection({required this.title, required this.items});

  final String title;
  final List<String> items;
}

import 'package:flutter/material.dart';
class VeterinarySupportScreen extends StatelessWidget {
  const VeterinarySupportScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Veterinary support'),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Veterinary officer contact',
                style: Theme.of(context).textTheme.titleLarge,
              ),
              const SizedBox(height: 12),
              Card(
                child: ListTile(
                  leading: const CircleAvatar(
                    child: Icon(Icons.medical_services_outlined),
                  ),
                  title: const Text('Veterinary information unavailable'),
                  subtitle: const Text('Available officers will be provided by the backend'),
                ),
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(
                    child: ElevatedButton.icon(
                      onPressed: () {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('Call action unavailable without a veterinary contact.')),
                        );
                      },
                      icon: const Icon(Icons.call_outlined),
                      label: const Text('Call'),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('SMS action unavailable without a veterinary contact.')),
                        );
                      },
                      icon: const Icon(Icons.sms_outlined),
                      label: const Text('SMS'),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              Text(
                'Submitted case history',
                style: Theme.of(context).textTheme.titleMedium,
              ),
              const SizedBox(height: 12),
              const ListTile(
                leading: Icon(Icons.assignment_outlined),
                title: Text('No submitted cases'),
                subtitle: Text('Livestock case history will appear after backend synchronization.'),
              ),
              const SizedBox(height: 20),
              Text(
                'Veterinary feedback',
                style: Theme.of(context).textTheme.titleMedium,
              ),
              const SizedBox(height: 10),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: const Text('No veterinary feedback is available.'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

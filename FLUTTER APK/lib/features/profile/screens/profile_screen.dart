import 'package:flutter/material.dart';
class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Profile'),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            children: [
              CircleAvatar(
                radius: 36,
                backgroundColor: Colors.green.shade100,
                child: Text(
                  'F',
                  style: const TextStyle(fontSize: 32, color: Colors.green),
                ),
              ),
              const SizedBox(height: 16),
              Text(
                'Farmer profile unavailable',
                style: Theme.of(context).textTheme.headlineSmall,
              ),
              const SizedBox(height: 6),
              const Text('Sign in to load your profile'),
              const SizedBox(height: 20),
              const _ProfileInfoRow(label: 'County', value: 'Unavailable'),
              const _ProfileInfoRow(label: 'Sub-county', value: 'Unavailable'),
              const _ProfileInfoRow(label: 'Ward', value: 'Unavailable'),
              const _ProfileInfoRow(label: 'Village', value: 'Unavailable'),
              const SizedBox(height: 18),
              ListTile(
                leading: const Icon(Icons.edit_outlined),
                title: const Text('Edit profile'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Profile editing requires a connected backend.')),
                  );
                },
              ),
              ListTile(
                leading: const Icon(Icons.settings_outlined),
                title: const Text('Settings'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Settings are unavailable until backend services are connected.')),
                  );
                },
              ),
              ListTile(
                leading: const Icon(Icons.logout_outlined, color: Colors.red),
                title: const Text('Logout', style: TextStyle(color: Colors.red)),
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Logout requires a valid backend session.')),
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ProfileInfoRow extends StatelessWidget {
  const _ProfileInfoRow({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label),
          Text(value),
        ],
      ),
    );
  }
}

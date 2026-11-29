import 'dart:io';

import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:mifugocare/theme/app_colors.dart';

class ScreeningScreen extends StatefulWidget {
  const ScreeningScreen({super.key});

  @override
  State<ScreeningScreen> createState() => _ScreeningScreenState();
}

class _ScreeningScreenState extends State<ScreeningScreen> {
  final ImagePicker _picker = ImagePicker();
  final List<String> _symptoms = [
    'Eating normally',
    'Cough',
    'Nasal discharge',
    'Diarrhea',
    'Weakness',
    'Skin abnormality',
  ];

  String _selectedSpecies = 'Goat';
  XFile? _imageFile;
  final List<String> _selectedSymptomsList = [];
  final TextEditingController _detailsController = TextEditingController();
  bool _isLoading = false;

  Future<void> _pickImage(ImageSource source) async {
    final picked = await _picker.pickImage(source: source, imageQuality: 85);
    if (picked != null) {
      setState(() => _imageFile = picked);
    }
  }

  Future<void> _submitScreening() async {
    if (_imageFile == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please upload or capture an image before continuing.')),
      );
      return;
    }
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Screening submission requires a connected screening service.'),
      ),
    );
  }

  @override
  void dispose() {
    _detailsController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Animal screening'),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Capture livestock health details',
                style: Theme.of(context).textTheme.headlineSmall,
              ),
              const SizedBox(height: 20),
              DropdownButtonFormField<String>(
                value: _selectedSpecies,
                decoration: const InputDecoration(labelText: 'Select animal species'),
                items: const [
                  DropdownMenuItem(value: 'Goat', child: Text('Goat')),
                  DropdownMenuItem(value: 'Cattle', child: Text('Cattle')),
                  DropdownMenuItem(value: 'Sheep', child: Text('Sheep')),
                  DropdownMenuItem(value: 'Poultry', child: Text('Poultry')),
                ],
                onChanged: (value) => setState(() => _selectedSpecies = value ?? 'Goat'),
              ),
              const SizedBox(height: 18),
              Text(
                'Animal image',
                style: Theme.of(context).textTheme.titleMedium,
              ),
              const SizedBox(height: 12),
              if (_imageFile != null)
                ClipRRect(
                  borderRadius: BorderRadius.circular(18),
                  child: Image.file(
                    File(_imageFile!.path),
                    height: 220,
                    width: double.infinity,
                    fit: BoxFit.cover,
                  ),
                )
              else
                Container(
                  height: 180,
                  width: double.infinity,
                  decoration: BoxDecoration(
                    border: Border.all(color: AppColors.border),
                    borderRadius: BorderRadius.circular(18),
                    color: AppColors.primaryLight,
                  ),
                  child: const Center(
                    child: Icon(Icons.image_outlined, size: 50, color: AppColors.primary),
                  ),
                ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () => _pickImage(ImageSource.camera),
                      icon: const Icon(Icons.camera_alt_outlined),
                      label: const Text('Camera'),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () => _pickImage(ImageSource.gallery),
                      icon: const Icon(Icons.photo_library_outlined),
                      label: const Text('Gallery'),
                    ),
                  ),
                ],
              ),
              if (_imageFile != null) ...[
                const SizedBox(height: 12),
                Row(
                  children: [
                    TextButton.icon(
                      onPressed: () => setState(() => _imageFile = null),
                      icon: const Icon(Icons.delete_outline),
                      label: const Text('Remove image'),
                    ),
                    const SizedBox(width: 8),
                    TextButton.icon(
                      onPressed: () => _pickImage(ImageSource.camera),
                      icon: const Icon(Icons.refresh_outlined),
                      label: const Text('Retake'),
                    ),
                  ],
                ),
              ],
              const SizedBox(height: 18),
              Text(
                'Symptoms',
                style: Theme.of(context).textTheme.titleMedium,
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: _symptoms.map((symptom) {
                  final selected = _selectedSymptomsList.contains(symptom);
                  return ChoiceChip(
                    label: Text(symptom),
                    selected: selected,
                    onSelected: (value) {
                      setState(() {
                        if (value) {
                          _selectedSymptomsList.add(symptom);
                        } else {
                          _selectedSymptomsList.remove(symptom);
                        }
                      });
                    },
                  );
                }).toList(),
              ),
              const SizedBox(height: 18),
              TextFormField(
                controller: _detailsController,
                maxLines: 4,
                decoration: const InputDecoration(
                  labelText: 'Optional animal details',
                  hintText: 'Include visible signs or behavior',
                ),
              ),
              const SizedBox(height: 18),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: _isLoading ? null : _submitScreening,
                  child: _isLoading
                      ? const SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                        )
                      : const Text('Submit screening request'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

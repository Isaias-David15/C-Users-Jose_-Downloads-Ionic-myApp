import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  petForm!: FormGroup;
  registeredPetJson: string | null = null;
  submitAttempted = false;

  constructor() {}

  ngOnInit() {
    this.petForm = new FormGroup({
      petName: new FormControl('', [Validators.required]),
      petType: new FormControl('', [Validators.required]),
      petAge: new FormControl('', [Validators.required, Validators.min(1)]),
      ownerName: new FormControl('', [Validators.required, Validators.minLength(5)])
    });
  }

  onSubmit() {
    this.submitAttempted = true;
    
    if (this.petForm.invalid) {
      return;
    }

    const formValues = this.petForm.value;
    const petData = {
      mascota: {
        nombre: formValues.petName.trim(),
        tipo: formValues.petType,
        edad: Number(formValues.petAge)
      },
      propietario: {
        nombre: formValues.ownerName.trim()
      },
      fechaRegistro: new Date().toLocaleString()
    };

    // Required console output as per assignment
    console.log('ok');
    console.log('Información de la Mascota Registrada:', this.petForm.value);
    
    // Save to local variable for display
    this.registeredPetJson = JSON.stringify(petData, null, 2);

    // Reset Form
    this.petForm.reset({
      petName: '',
      petType: '',
      petAge: '',
      ownerName: ''
    });
    this.submitAttempted = false;
  }
}

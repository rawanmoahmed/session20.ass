import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TeamMember {
  id: number;
  name: string;
  age: number;
  department: string;
  available: boolean;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  members = signal<TeamMember[]>([
    {
      id: 1,
      name: 'Esraa',
      age: 24,
      department: 'Development',
      available: true
    },
    {
      id: 2,
      name: 'Ahmed',
      age: 28,
      department: 'Marketing',
      available: false
    },
    {
      id: 3,
      name: 'Mona',
      age: 22,
      department: 'Design',
      available: true
    }
  ]);

  departments = [
    'All',
    'Development',
    'Marketing',
    'Design'
  ];

  selectedDepartment = signal('All');

  viewMode = signal('card');

  form = {
    name: '',
    age: 0,
    department: 'Development',
    available: true
  };

  errorMessage = signal('');

  filteredMembers = computed(() => {
    const department = this.selectedDepartment();

    if (department === 'All') {
      return this.members();
    }

    return this.members().filter(
      member => member.department === department
    );
  });

  addMember() {

    if (
      this.form.name.trim() === '' ||
      this.form.age <= 0 ||
      this.form.department === ''
    ) {
      this.errorMessage.set('Please enter valid member data.');
      return;
    }

    const newMember: TeamMember = {
      id: Date.now(),
      name: this.form.name,
      age: this.form.age,
      department: this.form.department,
      available: this.form.available
    };

    this.members.update(members => [
      ...members,
      newMember
    ]);

    this.clearForm();
    this.errorMessage.set('');
  }

  clearForm() {
    this.form = {
      name: '',
      age: 0,
      department: 'Development',
      available: true
    };
  }

  toggleAvailability(id: number) {

    this.members.update(members =>
      members.map(member =>
        member.id === id
          ? {
              ...member,
              available: !member.available
            }
          : member
      )
    );
  }

  deleteMember(id: number) {

    this.members.update(members =>
      members.filter(member => member.id !== id)
    );
  }
}
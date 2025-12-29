// Announcement model
export class Announcement {
  constructor(id, title, summary, createdBy) {
    this.id = id;
    this.title = title;
    this.summary = summary;
    this.createdBy = createdBy;
  }

  // Static method to create from data
  static fromData(data) {
    return new Announcement(data.id, data.title, data.summary, data.createdBy);
  }
}

// Sample announcements data
export const SAMPLE_ANNOUNCEMENTS = [
  {
    id: "1",
    title: "Hostel Water Issue",
    summary: "Water supply will be interrupted tomorrow morning.",
    createdBy: "user_101",
  },
  {
    id: "2",
    title: "Exam Schedule Update",
    summary: "Exam timetable has been updated.",
    createdBy: "user_205",
  },
  {
    id: "3",
    title: "Festival Holiday",
    summary: "College will remain closed on Friday.",
    createdBy: "user_310",
  },
];
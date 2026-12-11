export const meetingRooms = ['R301', 'R302', 'R401', 'R402'] as const;

export type MeetingRoom = (typeof meetingRooms)[number];

export type Booking = {
  id: number;
  room: MeetingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-11', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'สุดา แสงทอง', date: '2026-12-11', startHour: 13, hours: 1 },
  { id: 3, room: 'R401', bookedBy: 'กิตติพงษ์ วัฒนชัย', date: '2026-12-12', startHour: 10, hours: 3 },
  { id: 4, room: 'R402', bookedBy: 'นภัสสร พรหมมา', date: '2026-12-12', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'ธนกร สุขใจ', date: '2026-12-13', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'ปวีณา เจริญผล', date: '2026-12-14', startHour: 11, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'อนุชา พรหมมา', date: '2026-12-15', startHour: 15, hours: 3 },
  { id: 8, room: 'R402', bookedBy: 'วราภรณ์ ศรีสุข', date: '2026-12-16', startHour: 9, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'ศิริพร ใจงาม', date: '2026-12-17', startHour: 13, hours: 4 },
  { id: 10, room: 'R302', bookedBy: 'ภาคิน วงศ์เรือง', date: '2026-12-18', startHour: 10, hours: 2 },
];

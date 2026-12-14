import {useState} from 'react';
import DateField from './DateField.jsx';
import {request, useList} from './api.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({selection}) {
  const {items: rooms, error} = useList('/api/rooms');
  const [form, setForm] = useState({...empty, ...selection});
  const [message, setMessage] = useState('');

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    try {
      await request('/api/bookings', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(form)});
      setMessage('Đã đặt phòng');
    } catch (error) {
      setMessage(error instanceof TypeError ? 'Không thể kết nối máy chủ.' : error.message);
    }
  };

  if (!rooms) return <p role="status">{error || 'Đang tải phòng họp…'}</p>;
  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung
        <input required {...field('title')}
          onInvalid={event => event.currentTarget.setCustomValidity('Vui lòng nhập nội dung cuộc họp.')}
          onInput={event => event.currentTarget.setCustomValidity('')} />
      </label>
      <DateField value={form.date} onChange={date => setForm({...form, date})} />
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button>Đặt phòng</button>
      <p role="status">{message}</p>
    </form>
  );
}

import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import DateField, {displayDate} from './DateField.jsx';
import {request, useList} from './api.js';
import './styles.css';

const pages = {'book': 'Đặt phòng', 'rooms': 'Phòng họp', 'my-bookings': 'Lịch của tôi'};

function roomDate() {
  const today = new Date();
  return [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
}

function RoomList({date, book}) {
  const {items, error} = useList('/api/rooms?date=' + encodeURIComponent(date));
  if (!items) return <p role="status">{error || 'Đang tải phòng họp…'}</p>;
  return <div className="cards">{items.map(room =>
    <article key={room.id}>
      <h2>{room.name}</h2>
      <p>Sức chứa: {room.capacity} người</p>
      {room.slots.length ? room.slots.map(slot =>
        <p key={slot.start_time}>{slot.start_time}–{slot.end_time} đã đặt</p>
      ) : <p>Còn trống cả ngày</p>}
      <button onClick={() => book(room.id)}>Đặt phòng này</button>
    </article>
  )}</div>;
}

function MyBookings() {
  const {items, error} = useList('/api/bookings/mine');
  const [cancelled, setCancelled] = useState([]);
  const [message, setMessage] = useState('');

  async function cancel(booking) {
    if (!window.confirm('Bạn muốn hủy lịch “' + booking.title + '”?')) return;
    try {
      await request('/api/bookings/' + booking.id + '/cancel', {method: 'POST'});
      setCancelled(ids => [...ids, booking.id]);
      setMessage('Đã hủy lịch “' + booking.title + '”.');
    } catch {
      setMessage('Không thể hủy lịch. Vui lòng thử lại.');
    }
  }

  if (!items) return <p role="status">{error || 'Đang tải lịch…'}</p>;
  if (!items.length) return <p>Bạn chưa có lịch đặt phòng.</p>;
  return <>
    <div className="cards">{items.map(booking => {
      const inactive = booking.cancelled || cancelled.includes(booking.id);
      return <article key={booking.id}>
        <h2>{booking.title}</h2>
        <p>{booking.room}</p>
        <p>{displayDate(booking.date)} · {booking.start_time}–{booking.end_time}</p>
        <span className={'badge' + (inactive ? ' cancelled' : '')}>{inactive ? 'Đã hủy' : 'Đã đặt'}</span>
        {!inactive && <button className="outline" onClick={() => cancel(booking)}>Hủy lịch</button>}
      </article>;
    })}</div>
    <p role="status">{message}</p>
  </>;
}

function currentPage() {
  const key = window.location.hash.slice(1);
  return Object.hasOwn(pages, key) ? key : 'book';
}

function App() {
  const [page, setPage] = useState(currentPage);
  const [date, setDate] = useState(roomDate);
  const [selection, setSelection] = useState({});
  useEffect(() => {
    const navigate = () => setPage(currentPage());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  function book(roomId) {
    setSelection({roomId: String(roomId), date});
    window.location.hash = 'book';
  }
  return <>
    <header><strong>Đặt phòng họp</strong><nav aria-label="Điều hướng chính">
      {Object.entries(pages).map(([id, label]) => <a key={id} href={'#' + id}
        aria-current={page === id ? 'page' : undefined}>{label}</a>)}
    </nav></header>
    <main><h1>{pages[page]}</h1>
      {page === 'book' && <BookingForm selection={selection} />}
      {page === 'rooms' && <>
        <DateField value={date} onChange={setDate} />
        <RoomList key={date} date={date} book={book} />
      </>}
      {page === 'my-bookings' && <MyBookings />}
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);

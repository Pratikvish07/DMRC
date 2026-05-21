import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Ticket = { id: string; type: string; description: string; status: 'open'|'closed' };

type TicketsState = { tickets: Ticket[] };

const initialState: TicketsState = { tickets: [] };

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    createTicket(state, action: PayloadAction<Ticket>) {
      state.tickets.unshift(action.payload);
    },
    closeTicket(state, action: PayloadAction<string>) {
      const t = state.tickets.find((x) => x.id === action.payload);
      if (t) t.status = 'closed';
    },
  },
});

export const { createTicket, closeTicket } = ticketsSlice.actions;
export default ticketsSlice.reducer;

import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import { ViewState } from '@devexpress/dx-react-scheduler';
import {
  Scheduler,
  WeekView,
  Appointments,
} from '@devexpress/dx-react-scheduler-material-ui';
import { getSchedulesByEmployeeId } from '../api';
import '../styles/EmployeeDashboard.css';

const EmployeeDashboard = () => {
    const [schedules, setSchedules] = useState([]);
    const token = localStorage.getItem('token');
    
    const employeeId = 5;

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const data = await getSchedulesByEmployeeId(employeeId, token);
                setSchedules(data.map(schedule => ({
                    startDate: `${schedule.work_date}T${schedule.start_time}`,
                    endDate: `${schedule.work_date}T${schedule.end_time}`,
                    title: 'Trabalho'
                })));
            } catch (error) {
                console.error('Erro ao carregar horários:', error);
            }
        };

        fetchSchedules();
    }, [employeeId, token]);

    const currentDate = '2024-09-02';

    return (
        <div className="paper">
            <Paper>
                <Scheduler data={schedules}>
                    <ViewState currentDate={currentDate} />
                    <WeekView startDayHour={9} endDayHour={19} />
                    <Appointments />
                </Scheduler>
            </Paper>
        </div>
    );
};

export default EmployeeDashboard;

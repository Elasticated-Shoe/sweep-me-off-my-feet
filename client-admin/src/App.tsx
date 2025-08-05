import React, { useEffect, useState } from 'react';
import './App.css';
import { TEvent } from "@sweep/common";
import { useAuth0 } from '@auth0/auth0-react';

function App() {
  const { user, loginWithRedirect, isAuthenticated, logout, isLoading } = useAuth0();
  const test = useAuth0();
  
  const [events, setEvents] = useState<TEvent[]>([]);
  const [errors, setError] = useState<string[]>([]);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const createSweep = async (event: TEvent, token: string) => {
    const response = await fetch("http://localhost:3000/sweeps", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        sweep_id: event.eventId,
        openDate: event.startDate,
        name: event.name,
        events: []
      })
    });
  
    if(response.status >= 300) {
      setError([
        ...errors,
        (await response.json()).message
      ])
    }
  }

  const getEvents = async (token: string) => {
    const response = await fetch("http://localhost:3000/events/all", {
      headers: new Headers({
          'Authorization': `Bearer ${token}`
      })
    });
    const data = await response.json();
    if(response.status >= 300) {
      setError([
        ...errors,
        data.message
      ])
    } else {
      setEvents(data);
    }
  }

  useEffect(() => {
    (async () => {
      if(isLoading) {
        return;
      }
      console.log("is loading changed: ", isLoading)
      console.log("isAuthenticated: ", isAuthenticated)

      if(isAuthenticated) {
        console.log("logged in")

        try {
          setLoggedIn(true);
          const accessToken2 = await test.getAccessTokenSilently({ cacheMode: 'on' });
          setAccessToken(accessToken2);

          console.log(accessToken2)

          getEvents(accessToken2)
        } catch (error) {
          console.log('Error refreshing access token:', error);
          // Redirect the user to the login page
          loginWithRedirect();
        }
      } else {
        console.log("not logged in")
      }
    })();
  }, [isLoading]);

  return (
    <div className="App">
      <h1>Sweeps Admin</h1>
      {
        isAuthenticated && !isLoading && (
          <div>
            <h2>Welcome {user!.name}</h2>
          </div>
        )
      }
      {
        loggedIn ? (
          <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
            Log Out
          </button>
        ) : (
          <button onClick={() => loginWithRedirect({
            appState: { someValue: true }
          })}>
            Log In
          </button>
        )
      }
      {
        errors.length ? errors.map((error) => (
          <p>{ error }</p>
        )) : (<div></div>)
      }
      {
        events.length ? (
          <div style={{width: "100%;", display: "flex"}}>
            <div style={{width: "20%"}}>ID</div>
            <div style={{width: "20%"}}>NAME</div>
            <div style={{width: "20%"}}>TYPE</div>
            <div style={{width: "20%"}}>START DATE</div>
            <div style={{width: "20%"}}>SWEEP IT</div>
          </div>
        ) : (<div></div>)
      }
      {
        events.length ? events.map((event) => (
          <div key={event.eventId} style={{width: "100%;", display: "flex"}}>
            <div style={{width: "20%"}}>{event.eventId}</div>
            <div style={{width: "20%"}}>{event.name}</div>
            <div style={{width: "20%"}}>{event.type}</div>
            <div style={{width: "20%"}}>{(new Date(event.startDate * 1000)).toISOString()}</div>
            <div style={{width: "20%"}}>
              <button onClick={() => createSweep(event, accessToken!)}>Create</button>  
            </div>
          </div>
        )) : (<div>Loading...</div>)
      }
    </div>
  );
}

export default App;
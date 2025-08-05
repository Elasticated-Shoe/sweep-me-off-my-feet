import React, { useEffect, useState } from 'react';
import { TSweep, TUserEntry } from "@sweep/common"
import './App.css';
import { useAuth0 } from "@auth0/auth0-react";

const hardcodedSweep = "70529dd9-c89b-47e7-a285-84bc4f1e87d1";

function App() {
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [sweeps, setSweeps] = useState<(TSweep & TUserEntry)[]>([]);
  const [errors, setError] = useState<string[]>([]);
  const { user, loginWithRedirect, isAuthenticated, logout, isLoading } = useAuth0();
  const test = useAuth0();
  
  const fetchSweep = async (token: string | null = null) => {
    const options = token ? {
      headers: new Headers({
          'Authorization': `Bearer ${token}`
      })
    } : {}

    console.log("sending token: ", token)

    const allSweeps = (await (await fetch("http://localhost:3000/sweeps/all")).json())
    if(!allSweeps.length) {
      return setSweeps([]);
    }
    const response = await fetch(`http://localhost:3000/sweeps/${allSweeps[0].sweepId}`, options);
    if(response.status >= 300) {
      setError([
        ...errors,
        (await response.json()).message
      ])
    } else {
      const data = await response.json();
      console.log(data)
      setSweeps([data]);
    }
  }

  const joinSweep = async (sweepId: string ,token: string) => {
    const response = await fetch(`http://localhost:3000/sweeps/${sweepId}`, {
      method: "POST",
      headers: {
        'Authorization': `Bearer ${token}`
      },
    });

    // return response.json();
  }

  useEffect(() => {
    //@ts-ignore
    console.log(window.state);
    //@ts-ignore
  }, [window.state]);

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
          const accessToken2 = await test.getAccessTokenSilently({ cacheMode: 'off' });
          setAccessToken(accessToken2);

          console.log(accessToken2)

          fetchSweep(accessToken2)
        } catch (error) {
          console.log('Error refreshing access token:', error);
          // Redirect the user to the login page
          loginWithRedirect();
        }
      } else {
        console.log("not logged in");

        // loginWithRedirect({})
        

        fetchSweep()
      }
    })();
  }, [isLoading]);

  useEffect(() => {
    console.log(isAuthenticated)
  }, [isAuthenticated]);

  return (
    <div className="App">
      <h1>Sweeps Client</h1>
      {
        isAuthenticated && !isLoading && (
          <div>
            <h2>Welcome {user!.name}</h2>
          </div>
        )
      }
      {
        errors.length ? errors.map((error) => (
          <p>{ error }</p>
        )) : (<div></div>)
      }
      {
        sweeps.length ? (
          <div style={{width: "100%;", display: "flex"}}>
            <div style={{width: "20%"}}>ID</div>
            <div style={{width: "20%"}}>NAME</div>
            <div style={{width: "20%"}}>START DATE</div>
            <div style={{width: "20%"}}>Events</div>
            <div style={{width: "20%"}}>Button</div>
          </div>
        ) : (<div></div>)
      }
      {
        sweeps.length ? sweeps.map((sweep) => (
          <div key={sweep.sweepId} style={{width: "100%;", display: "flex"}}>
            <div style={{width: "20%"}}>{sweep.sweepId}</div>
            <div style={{width: "20%"}}>{sweep.name}</div>
            <div style={{width: "20%"}}>{(new Date(sweep.openDate)).toISOString()}</div>
            <div style={{width: "20%"}}>Events: {"[]"}</div>
            <div style={{width: "20%"}}>
              {
                sweep.entryId ? (
                  <p>You have entered this sweep</p>
                ) : (
                  <div></div>
                )
              }
              {
                loggedIn && accessToken && !sweep.entryId ? (
                  <button onClick={async () => {
                    await joinSweep(sweep.sweepId, accessToken);
                    window.location.reload()
                  }}>Join</button>  
                ) : (
                  <div></div>
                )
              }
              {
                !loggedIn ? (
                  <p>Log in to join</p>
                ) : (
                  <div></div>
                )
              }
            </div>
          </div>
        )) : (<div>There are no Sweeps at the moment</div>)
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
      
      
      
    </div>
    
  );
}

export default App;
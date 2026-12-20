/* Firebase web configuration is public. Firestore rules enforce private per-user access. */
(() => {
  const config = {
    apiKey: "AIzaSyB8yrewt1nY9DoMPdVQXOoglPQWl13cwGE",
    authDomain: "rupee-personal-app.firebaseapp.com",
    projectId: "rupee-personal-app",
    storageBucket: "rupee-personal-app.firebasestorage.app",
    messagingSenderId: "992350346041",
    appId: "1:992350346041:web:d15321e1646322ea81e6e8"
  };
  try {
    firebase.initializeApp(config);
    const auth = firebase.auth(), db = firebase.firestore();
    const root = uid => db.collection('users').doc(uid);
    let lastSaved = {accounts:new Map(),transactions:new Map(),budgets:new Map()}, writeQueue=Promise.resolve();
    window.rupeeCloud = {
      get currentUser(){return auth.currentUser},
      onAuth: (callback, onError) => auth.onAuthStateChanged(callback, onError),
      signIn: (email, password) => auth.signInWithEmailAndPassword(email, password),
      signUp: (email, password) => auth.createUserWithEmailAndPassword(email, password),
      signInGoogle: async () => { const provider=new firebase.auth.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});try{return await auth.signInWithPopup(provider)}catch(error){if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/web-storage-unsupported'].includes(error.code))return auth.signInWithRedirect(provider);throw error} },
      getRedirectResult: () => auth.getRedirectResult(),
      sendVerification: user => user.sendEmailVerification({url:location.origin+location.pathname}),
      reset: email => auth.sendPasswordResetEmail(email),
      updateProfile: name => auth.currentUser.updateProfile({displayName:name}),
      signOut: () => auth.signOut(),
      async load(uid) {
        const r=root(uid), names=['accounts','transactions','budgets'];
        const lists=await Promise.race([Promise.all(names.map(name=>r.collection(name).get())),new Promise((_,reject)=>setTimeout(()=>reject(new Error('Cloud record check timed out. Confirm internet access and the published Firestore rules, then try again.')),20000))]);
        const result={demo:false};
        names.forEach((name,i)=>{result[name]=lists[i].docs.map(doc=>doc.data());lastSaved[name]=new Map(result[name].map(item=>[item.id,JSON.stringify(item)]))});
        return result;
      },
      save(uid,data) {
        const snapshot={accounts:data.accounts,transactions:data.transactions,budgets:data.budgets};
        writeQueue=writeQueue.catch(()=>{}).then(async()=>{
          const r=root(uid), changes=[];
          for(const name of Object.keys(snapshot)){
            const collection=r.collection(name), current=new Map(snapshot[name].map(item=>[item.id,item]));
            for(const [id,raw] of lastSaved[name])if(!current.has(id))changes.push({ref:collection.doc(id),remove:true});
            for(const [id,item] of current){const raw=JSON.stringify(item);if(lastSaved[name].get(id)!==raw)changes.push({ref:collection.doc(id),item,raw,name,id})}
          }
          for(let offset=0;offset<changes.length;offset+=450){const batch=db.batch();changes.slice(offset,offset+450).forEach(change=>change.remove?batch.delete(change.ref):batch.set(change.ref,change.item));await batch.commit()}
          for(const name of Object.keys(snapshot))lastSaved[name]=new Map(snapshot[name].map(item=>[item.id,JSON.stringify(item)]));
        });
        return writeQueue;
      }
    };
  } catch (error) { console.error('Rupee cloud setup failed',error); window.rupeeCloudError=error; }
})();

# ESERCIZIO 3: Debugging Challenge

- Riga 13: mancanza dell'invio dello status code. Inserito status code
- Riga 13: cambio di res.send in res.json
- Riga 18: mancanza della funzione `ParseInt` sul parametro passato nell'URL. Questo porta ad avere un risultato sempre negativo dato che si compara un integer a un char
- Riga 22: mancanza dell'invio dello status code. Inserito status code
- Riga 27: aggiunta del controllo sulla presenza dei campi `name` e `email`
- Righe 35-37: aggiunta del messaggio di errore nel caso i campi `name` e `email` non fossero presenti
- Riga 42: mancanza della funzione `ParseInt` sul parametro passato nell'URL. Questo porta ad avere un risultato sempre negativo dato che si compara un integer a un char
- Riga 46: aggiunta del controllo sulla presenza dei campi `name` e `email`
- Righe 51-53: aggiunta del messaggio di errore nel caso i campi `name` e `email` non fossero presenti
- Riga 58: mancanza della funzione `ParseInt` sul parametro passato nell'URL. Questo porta ad avere un risultato sempre negativo dato che si compara un integer a un char
- Riga 59: controllo che l'id inserito sia effettivamente presente nell'array degli utenti. In caso contrario la funzione `findIndex` andrebbe a restituire il valore `-1`, finendo per eliminare l'ultimo elemento nell'array degli utenti
- Righe 62-64: aggiunta del messaggio di errore nel caso l'id dell'utente ricercato non fosse stato trovato
- Riga 68: rimozione di `async` in quanto la funzione non è asincrona
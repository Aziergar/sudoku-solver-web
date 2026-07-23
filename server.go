package main

import "net/http"

func main() {
	var fileServer = http.FileServer(http.Dir("./build/"))

	http.HandleFunc("/", func(writer http.ResponseWriter, request *http.Request) {
		if request.URL.Path == "/" {
			http.ServeFile(writer, request, "./build/index.html")
		} else {
			fileServer.ServeHTTP(writer, request)
		}
	})

	http.ListenAndServe("127.0.0.1:5050", nil)
}

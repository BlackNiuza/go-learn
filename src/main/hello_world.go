package main

import (
	"fmt"
	"time"
)

func main() {
	fmt.Println("Hello World!")
	
	now := time.Now()
	fmt.Printf("Current time: %s\n", now.Format("2006-01-02 15:04:05"))
	
	greetWithTime(now)
}

func greetWithTime(t time.Time) {
	hour := t.Hour()
	var greeting string
	
	switch {
	case hour >= 5 && hour < 12:
		greeting = "Good morning!"
	case hour >= 12 && hour < 18:
		greeting = "Good afternoon!"
	case hour >= 18 && hour < 22:
		greeting = "Good evening!"
	default:
		greeting = "Good night!"
	}
	
	fmt.Println(greeting)
}

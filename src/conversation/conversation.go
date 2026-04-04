package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
	"time"
)

func main() {
	fmt.Println("欢迎使用对话程序！")
	fmt.Println("-------------------")
	
	scanner := bufio.NewScanner(os.Stdin)
	
	for {
		fmt.Print("\n你: ")
		if !scanner.Scan() {
			break
		}
		
		input := scanner.Text()
		input = strings.TrimSpace(input)
		
		if input == "" {
			continue
		}
		
		if input == "退出" || input == "exit" || input == "quit" {
			fmt.Println("对话程序: 再见！")
			break
		}
		
		response := getResponse(input)
		fmt.Println("对话程序:", response)
	}
}

func getResponse(input string) string {
	input = strings.ToLower(input)
	
	switch {
	case strings.Contains(input, "你好") || strings.Contains(input, "hello") || strings.Contains(input, "hi"):
		return "你好！很高兴见到你！"
	
	case strings.Contains(input, "时间") || strings.Contains(input, "time"):
		now := time.Now()
		return fmt.Sprintf("现在的时间是: %s", now.Format("2006-01-02 15:04:05"))
	
	case strings.Contains(input, "名字") || strings.Contains(input, "name"):
		return "我是一个简单的对话程序，你可以叫我小智！"
	
	case strings.Contains(input, "帮助") || strings.Contains(input, "help"):
		return "你可以问我关于时间、名字，或者说'你好'来打招呼。输入'退出'来结束对话。"
	
	case strings.Contains(input, "再见") || strings.Contains(input, "bye"):
		return "再见！期待下次与你聊天！"
	
	default:
		return "我不太理解你说的是什么，你可以试试问我时间或者名字！"
	}
}

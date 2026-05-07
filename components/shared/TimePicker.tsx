"use client"
import React, { useRef, useState } from "react"
import {
  DatePicker,
  DateValue,
  TimeInput,
  TimeInputProps,
} from "@mantine/dates"
import { ActionIcon, rem, TextInput } from "@mantine/core"
import dayjs from "dayjs"
import { FaRegClock } from "react-icons/fa6"
import { RFC } from "@/types"

const TimePicker: RFC<TimeInputProps> = ({ ...props }) => {
  const ref = useRef<HTMLInputElement>(null)

  const pickerControl = (
    <ActionIcon
      variant="subtle"
      color="gray"
      onClick={() => ref.current?.showPicker()}
    >
      <FaRegClock
        style={{ width: rem(16), height: rem(16) }}
        strokeWidth={1.5}
      />
    </ActionIcon>
  )

  return <TimeInput ref={ref} rightSection={pickerControl} {...props} />
}

export default TimePicker

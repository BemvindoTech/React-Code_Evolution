import React from 'react'
import style from "./Alert.module.css"

export const Alert = ({children, type="success"}) => {
  return (
    <div className={`${style.alert} ${style[type]}`}>{children}</div>
  )
}

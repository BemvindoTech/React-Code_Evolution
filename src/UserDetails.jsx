import React from 'react'

export const UserDetails = ({name, isOnline, isPremium, isNewUser, hideOffline=true ,role}) => {
    if (hideOffline && isOnline){
        return null;
    }
    let roleBadge = null;
    if (role === "admin"){
        roleBadge = <span>🔑 Admin</span>
    }else if (role === "moderator"){
        roleBadge = <span>👮 Moderator</span>
    }else if (role === "VIP"){
        roleBadge = <span>💎  VIP</span>
    }
  return (
    <div>
        <h3>
            {name}
            {isPremium && "⭐"}
            {isNewUser && "🎉"}
            {roleBadge}
        </h3>
        <span>Status: {isOnline ? "🟢 Online": "🛑 Offline"}</span>
        <p>{isOnline? "Available for chat": "Not available"}</p>
        {isOnline ? (
            <button>Send a message</button>
        ):
        (
            <small>Check back later</small>
        )}

    </div>
  )
}

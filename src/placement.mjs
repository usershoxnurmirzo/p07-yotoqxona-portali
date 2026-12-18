/**
 * P07 asosiy biznes qoidasi:
 * Xonada bo'sh o'rin bo'lmasa (occupied >= capacity),
 * yangi talabani joylashtirish rad etiladi (409 ROOM_FULL).
 */
export function assignRoom(room, application) {
  if (!room || typeof room.capacity !== "number" || typeof room.occupied !== "number") {
    return {
      ok: false,
      status: 400,
      code: "INVALID_ROOM",
      message: "Xona ma'lumotlari noto'g'ri kiritilgan."
    };
  }

  if (!application || !application.id) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_APPLICATION",
      message: "Ariza ma'lumotlari topilmadi."
    };
  }

  if (room.occupied >= room.capacity) {
    return {
      ok: false,
      status: 409,
      code: "ROOM_FULL",
      message: `${room.roomNumber}-xona to'lgan (${room.occupied}/${room.capacity}). Bo'sh o'rin mavjud emas.`
    };
  }

  room.occupied += 1;

  return {
    ok: true,
    status: 201,
    code: "PLACED",
    message: `${application.id} arizasi ${room.roomNumber}-xonaga muvaffaqiyatli biriktirildi.`,
    room: {
      roomNumber: room.roomNumber,
      occupied: room.occupied,
      capacity: room.capacity,
      freeBeds: room.capacity - room.occupied
    }
  };
}

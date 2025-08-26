// explain the difference between getBy, findBy, queryBy:
// getby    findby    queryby
//   ⬇        ⬇         ⬇
//  Sync      Async     Sync

// getBy = The element must exist, otherwise it throws an error.
// queryBy = The element may not exist, if not found it returns null.
// findBy = Waits (async) until the element appears, otherwise rejects.

for (i = 0; i < 4; i++)
    for (j = 0; j < 5; j++)
        if (i % 2 == 0)
            a[i][j] = 5 * (i + 1) - j;
        else
            a[i][j] = 5 * i + j + 1;

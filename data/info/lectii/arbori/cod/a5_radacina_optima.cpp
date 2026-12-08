#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("arbore.in");
int n, a[101][101], d[101];

int inaltime(int r)                     // inaltimea cu radacina r (BFS)
{
    int coada[101], st = 1, dr = 0, h = 0;
    for (int i = 1; i <= n; i++) d[i] = -1;
    d[r] = 0;
    coada[++dr] = r;
    while (st <= dr)
    {
        int x = coada[st++];
        if (d[x] > h) h = d[x];
        for (int y = 1; y <= n; y++)
            if (a[x][y] == 1 && d[y] == -1)
            {
                d[y] = d[x] + 1;
                coada[++dr] = y;
            }
    }
    return h;
}

int main()
{
    int x, y;
    fin >> n;
    for (int i = 1; i < n; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    int hmin = n, rmin = 0;
    for (int r = 1; r <= n; r++)
    {
        int h = inaltime(r);
        if (h < hmin)
        {
            hmin = h;
            rmin = r;
        }
    }
    cout << "inaltime minima: " << hmin << " (radacina " << rmin << ")\n";
    return 0;
}
